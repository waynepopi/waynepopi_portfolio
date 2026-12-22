const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { runInNewContext } = require("node:vm");
const ts = require("typescript");

const read = (name) => readFileSync(resolve(__dirname, "..", name), "utf8");

// Compile the actual source once, then isolate each test's browser globals.
function compile(fileName) {
  const { outputText } = ts.transpileModule(read(fileName), {
    fileName,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });
  return (globals) => {
    const exports = {};
    runInNewContext(outputText, { exports, ...globals }, { filename: fileName });
    return exports;
  };
}

module.exports = { read, compile };
