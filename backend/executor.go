package main

import (
	"fmt"
	"os"
	"os/exec"
	"time"
)

type LangConfig struct {
	FileName   string
	Image      string
	RunCommand []string
}

var languages = map[string]LangConfig{

	"python": {
		FileName:   "main.py",
		Image:      "python:3.12",
		RunCommand: []string{"python", "main.py"},
	},

	"node": {
		FileName:   "main.js",
		Image:      "node:22",
		RunCommand: []string{"node", "main.js"},
	},

	"ruby": {
		FileName:   "main.rb",
		Image:      "ruby:3.3",
		RunCommand: []string{"ruby", "main.rb"},
	},

	"java": {
		FileName:   "Main.java",
		Image:      "eclipse-temurin:21-jdk-jammy",
		RunCommand: []string{"sh", "-c", "javac Main.java && java Main"},
	},

	"cpp": {
		FileName:   "main.cpp",
		Image:      "gcc:13",
		RunCommand: []string{"sh", "-c", "g++ main.cpp -o main && ./main"},
	},

	"c": {
		FileName:   "main.c",
		Image:      "gcc:13",
		RunCommand: []string{"sh", "-c", "gcc main.c -o main && ./main"},
	},

	"rust": {
		FileName:   "main.rs",
		Image:      "rust:1.75",
		RunCommand: []string{"sh", "-c", "rustc main.rs -o main && ./main"},
	},

	"go": {
		FileName:   "main.go",
		Image:      "golang:1.22",
		RunCommand: []string{"go", "run", "main.go"},
	},
}

func ExecuteCode(language, code string) (string, error) {

	config, ok := languages[language]
	if !ok {
		return "", fmt.Errorf("language not supported")
	}

	// unique folder per request
	dir := fmt.Sprintf("./tmp/job-%d", time.Now().UnixNano())
	os.MkdirAll(dir, 0755)

	// create source file
	filePath := dir + "/" + config.FileName
	os.WriteFile(filePath, []byte(code), 0644)

	args := []string{
		"run",
		"--rm",
		"-v", dir + ":/app",
		"-w", "/app",
		"--memory=256m",
		"--cpus=1",
		"--network=none",
		config.Image,
	}

	args = append(args, config.RunCommand...)

	cmd := exec.Command("docker", args...)

	out, err := cmd.CombinedOutput()

	// cleanup
	os.RemoveAll(dir)

	if err != nil {
		return string(out), fmt.Errorf("execution failed: %v", err)
	}
	return string(out), nil
}