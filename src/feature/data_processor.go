package feature

import (
	"fmt"
	"strings"
	"time"
)

// DataProcessor 处理各种数据的结构体
type DataProcessor struct {
	Name      string
	CreatedAt time.Time
	Count     int
}

// NewDataProcessor 创建新的数据处理器
func NewDataProcessor(name string) *DataProcessor {
	return &DataProcessor{
		Name:      name,
		CreatedAt: time.Now(),
		Count:     0,
	}
}

// Process 处理字符串数据
func (dp *DataProcessor) Process(data []string) []string {
	dp.Count++
	
	result := make([]string, len(data))
	for i, item := range data {
		result[i] = fmt.Sprintf("处理结果(%s): %s", dp.Name, strings.ToUpper(item))
	}
	
	return result
}

// GetStats 获取处理器状态
func (dp *DataProcessor) GetStats() map[string]interface{} {
	return map[string]interface{}{
		"name":       dp.Name,
		"created_at": dp.CreatedAt,
		"count":      dp.Count,
	}
}
