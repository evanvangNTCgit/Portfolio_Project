export default {
  spec_dir: "testing/spec",
  spec_files: [
    "**/*[sS]pec.?(m)js",
    "!jasmine_examples/*[sS]pec.?(m)js"
  ],
  helpers: [
    "helpers/**/*.?(m)js"
  ],
  env: {
    stopSpecOnExpectationFailure: false,
    random: true,
    forbidDuplicateNames: true
  }
}
