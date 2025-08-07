#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import time
import json
from typing import List, Dict, Any

class DataAnalyzer:
    """数据分析器类"""
    
    def __init__(self, name: str):
        self.name = name
        self.created_at = time.time()
        self.analysis_count = 0
    
    def analyze(self, data: List[Any]) -> Dict[str, Any]:
        """分析输入数据并返回结果"""
        self.analysis_count += 1
        
        if not data:
            return {"error": "没有数据可分析"}
        
        result = {
            "count": len(data),
            "analyzer": self.name,
            "timestamp": time.time(),
            "summary": {
                "numeric_items": sum(1 for item in data if isinstance(item, (int, float))),
                "string_items": sum(1 for item in data if isinstance(item, str)),
                "other_items": sum(1 for item in data if not isinstance(item, (int, float, str)))
            }
        }
        
        return result
    
    def get_stats(self) -> Dict[str, Any]:
        """获取分析器状态"""
        return {
            "name": self.name,
            "uptime": time.time() - self.created_at,
            "analysis_count": self.analysis_count
        }
    
    def to_json(self) -> str:
        """将状态转换为JSON字符串"""
        return json.dumps(self.get_stats(), ensure_ascii=False)

# 测试代码
if __name__ == "__main__":
    analyzer = DataAnalyzer("测试分析器")
    test_data = [1, "字符串", 3.14, [1, 2], {"key": "value"}]
    result = analyzer.analyze(test_data)
    print(f"分析结果: {result}")
    print(f"分析器状态: {analyzer.to_json()}")
