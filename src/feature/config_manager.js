/**
 * 配置管理器模块
 * @module ConfigManager
 */

class ConfigManager {
  /**
   * 创建配置管理器
   * @param {string} name - 配置名称
   * @param {Object} defaultConfig - 默认配置
   */
  constructor(name, defaultConfig = {}) {
    this.name = name;
    this.createdAt = new Date();
    this.defaultConfig = defaultConfig;
    this.currentConfig = { ...defaultConfig };
    this.history = [];
  }
  
  /**
   * 更新配置
   * @param {Object} newConfig - 新配置对象
   * @returns {Object} 更新后的完整配置
   */
  updateConfig(newConfig) {
    // 保存历史记录
    this.history.push({
      timestamp: new Date(),
      config: { ...this.currentConfig }
    });
    
    // 更新配置
    this.currentConfig = {
      ...this.currentConfig,
      ...newConfig
    };
    
    return this.currentConfig;
  }
  
  /**
   * 重置为默认配置
   * @returns {Object} 默认配置
   */
  resetToDefault() {
    this.history.push({
      timestamp: new Date(),
      config: { ...this.currentConfig },
      action: "reset"
    });
    
    this.currentConfig = { ...this.defaultConfig };
    return this.currentConfig;
  }
  
  /**
   * 获取配置值
   * @param {string} key - 配置键
   * @param {*} defaultValue - 如果键不存在时的默认值
   * @returns {*} 配置值
   */
  get(key, defaultValue = null) {
    return key in this.currentConfig 
      ? this.currentConfig[key] 
      : defaultValue;
  }
  
  /**
   * 获取管理器状态
   * @returns {Object} 状态对象
   */
  getStatus() {
    return {
      name: this.name,
      uptime: (new Date() - this.createdAt) / 1000,
      configSize: Object.keys(this.currentConfig).length,
      historyCount: this.history.length
    };
  }
}

// 示例用法
const defaultAppConfig = {
  theme: "light",
  language: "zh-CN",
  notifications: true,
  autoSave: true
};

const configManager = new ConfigManager("应用配置", defaultAppConfig);
console.log("初始配置:", configManager.currentConfig);

// 更新配置
configManager.updateConfig({
  theme: "dark",
  autoSave: false
});
console.log("更新后配置:", configManager.currentConfig);

// 获取特定配置
console.log("当前主题:", configManager.get("theme"));
console.log("不存在的配置:", configManager.get("unknownKey", "默认值"));

module.exports = ConfigManager;
