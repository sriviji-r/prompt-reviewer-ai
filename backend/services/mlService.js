const { spawn } = require("child_process");
const path = require("path");

const classifyPrompt = (promptText) => {
  return new Promise((resolve, reject) => {
    const scriptPath = path.resolve(__dirname, "../../ml-model/predict.py");
    const pythonExecutable = process.env.PYTHON_PATH || "python";

    const pythonProcess = spawn(pythonExecutable, [scriptPath, promptText]);

    let stdoutData = "";
    let stderrData = "";

    pythonProcess.stdout.on("data", (data) => {
      stdoutData += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      stderrData += data.toString();
    });

    pythonProcess.on("error", (err) => {
      reject(new Error(`Failed to start Python process: ${err.message}`));
    });

    pythonProcess.on("close", (code) => {
      if (code !== 0) {
        return reject(
          new Error(
            stderrData.trim() || stdoutData.trim() || `Python exited with code ${code}`
          )
        );
      }

      try {
        const result = JSON.parse(stdoutData.trim());
        if (result.error) {
          return reject(new Error(result.error));
        }
        resolve(result);
      } catch (parseError) {
        reject(new Error(`Invalid JSON from ML model: ${stdoutData}`));
      }
    });
  });
};

module.exports = { classifyPrompt };