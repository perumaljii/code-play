package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func RunHandler(c *gin.Context) {
	var req RunRequest

	if err := c.BindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "invalid request",
		})
		return
	}

	output, err := ExecuteCode(req.Language, req.Code)

	c.JSON(http.StatusOK, gin.H{
		"output": output,
		"error":  errString(err),
	})
}

func errString(err error) string {
	if err == nil {
		return ""
	}
	return err.Error()
}