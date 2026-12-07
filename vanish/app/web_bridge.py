"""Vanish on the web: the same engine as the Android app (fuck_data_brokers plus the app's bridge, both loaded
from github.com/jbecher728/Vanish-Data at start-up), minus what a browser can't do. A browser can't reach a mail
server, so letters open pre-filled in Gmail or your mail app and you tap Send; replies are pasted in. Everything
is kept in this browser's storage. Every function returns JSON text: {"ok": ...} or {"error": "..."}."""

import json
import sys
import types

try:
    import ssl  # noqa: F401
except ImportError:
    # Pyodide ships ssl as a separate download. Only the mail code uses it, and a browser never runs that code,
    # so a stand-in is enough for the engine to load.
    ssl = types.ModuleType('ssl')
    ssl.get_default_verify_paths = lambda: types.SimpleNamespace(cafile=None, capath=None)
    ssl.create_default_context = lambda *args, **kwargs: None
    ssl.SSLError = OSError
    sys.modules['ssl'] = ssl

import bridge
from fdbtool import fuck_data_brokers as fdb

HOME = '/vanish/data'


def _offline(*args, **kwargs):
    raise OSError('the live registry is not reachable from a browser; using the list that ships with Vanish')


fdb.fetch = _offline  # the bundled broker list stands in, as the tool does whenever a registry is down


def _run(work):
    return bridge._run(HOME, '', '', work)


def setup(args_json):
    return bridge.tool(HOME, '', '', 'fdb_setup', args_json)


def tool(name, args_json='{}'):
    return bridge.tool(HOME, '', '', name, args_json)


def state():
    return _run(lambda: fdb.load())


def places():
    return bridge.places()


def write_letters(limit):
    """Find brokers, write the next letters, add copy requests, chase late ones. Sends nothing."""
    return bridge.auto(HOME, '', '', int(limit), False, False)


def outbox():
    """Every email waiting to go, with links that open it ready to send."""
    def work():
        items = []
        for item in fdb.unsent(fdb.load()):
            items.append(dict(item, gmail=fdb.gmail_link(item['to'], item['subject'], item['body']),
                              mailto=fdb.mailto(item['to'], item['subject'], item['body'])))
        return items
    return _run(work)


def mark_sent(ref, label):
    """You sent it: a first letter starts its deadline; a follow-up leaves the queue."""
    def work():
        state = fdb.load()
        if label == 'request':
            done = fdb.mark_sent(state, [ref])
        else:
            before = len(state.get('mail', []))
            state['mail'] = [m for m in state.get('mail', []) if not (m['ref'] == ref and m['label'] == label)]
            done = [ref] if len(state['mail']) < before else []
            if done and ref in state['requests']:
                fdb.log(state['requests'][ref], label.replace('-', ' ').replace('_', ' ').capitalize() + ' sent.')
        fdb.save(state)
        return done
    return _run(work)


def companies():
    return bridge.companies(HOME)


def company_letter(key, everything):
    return bridge.company_letter(HOME, key, bool(everything))


def export_state():
    return _run(lambda: (fdb.home() / 'state.json').read_text(encoding='utf-8') if (fdb.home() / 'state.json').exists() else '')


def import_state(text):
    def work():
        data = json.loads(text)
        if not isinstance(data, dict) or not isinstance(data.get('requests'), dict) or not isinstance(data.get('brokers'), dict):
            raise fdb.Oops('That file is not a Vanish backup.')
        fdb.save(data)
        return len(data['requests'])
    return _run(work)


def wipe():
    def work():
        for path in sorted(fdb.home().rglob('*'), reverse=True):
            path.unlink() if path.is_file() else path.rmdir()
        return True
    return _run(work)
