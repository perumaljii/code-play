package main

type RunRequest struct {
	Language string `json:"language"`
	Code     string `json:"code"`
}