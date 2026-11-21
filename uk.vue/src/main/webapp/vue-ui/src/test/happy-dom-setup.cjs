const {Window} = require('happy-dom');

const window = new Window();
const g = globalThis;

g.window = window;
g.document = window.document;
g.HTMLElement = window.HTMLElement;
g.SVGElement = window.SVGElement;
g.Element = window.Element;
g.Node = window.Node;
g.Text = window.Text;
g.DocumentFragment = window.DocumentFragment;
g.CustomEvent = window.CustomEvent;
g.getComputedStyle = window.getComputedStyle.bind(window);
g.requestAnimationFrame = (cb) => {
    cb(0);
    return 0;
};
window.requestAnimationFrame = g.requestAnimationFrame;
