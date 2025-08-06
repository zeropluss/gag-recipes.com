/**
 * GAG Recipes - Main Application Script
 * 主应用程序入口点，负责初始化和协调所有模块
 */

class GAGRecipeApp {
  constructor() {
    this.isInitialized = false;
    this.modules = {};
    this.config = {
      animationDelay: 100,
      scrollOffset: 100,
      debounceDelay: 300
    };
    
    // 绑定方法上下文
    this.init = this.init.bind(this);
    this.handleScroll = this.handleScroll.bind(this);
    this.handleResize = this.handleResize.bind(this);
  }

  /**
   * 初始化应用程序
   */
  async init() {
    if (this.isInitialized) return;
    
    try {
      // 显示加载状态
      this.showLoadingState();
      
      // 初始化核心功能
      await this.initializeCore();
      
      // 初始化模块
      await this.initializeModules();
      
      // 设置事件监听器
      this.setupEventListeners();
      
      // 初始化动画
      this.initializeAnimations();
      
      // 隐藏加载状态
      this.hideLoadingState();
      
      this.isInitialized = true;
      console.log('GAG Recipe App initialized successfully');
    } catch (error) {
      console.error('Failed to initialize GAG Recipe App:', error);
      this.showErrorState(error.message);
    }
  }

  /**
   * 初始化核心功能
   */
  async initializeCore() {
    // 检查浏览器兼容性
    this.checkBrowserCompatibility();
    
    // 设置主题
    this.initializeTheme();
    
    // 初始化导航
    this.initializeNavigation();
    
    // 设置平滑滚动
    this.setupSmoothScroll();
  }

  /**
   * 初始化模块
   */
  async initializeModules() {
    // 等待模块类加载完成
    await this.waitForModules();
    
    // 初始化各个模块
    if (window.RecipeCalculator) {
      this.modules.calculator = new RecipeCalculator();
    }
    
    if (window.RecipeDatabase) {
      this.modules.database = new RecipeDatabase();
    }
    
    if (window.UIComponents) {
      this.modules.ui = new UIComponents();
    }
    
    // 初始化所有模块
    for (const [name, module] of Object.entries(this.modules)) {
      if (module && typeof module.init === 'function') {
        await module.init();
        console.log(`Module ${name} initialized`);
      }
    }
  }

  /**
   * 等待模块加载完成
   */
  waitForModules() {
    return new Promise((resolve) => {
      const checkModules = () => {
        if (window.RecipeCalculator && window.RecipeDatabase && window.UIComponents) {
          resolve();
        } else {
          setTimeout(checkModules, 50);
        }
      };
      checkModules();
    });
  }

  /**
   * 检查浏览器兼容性
   */
  checkBrowserCompatibility() {
    const requiredFeatures = [
      'fetch',
      'Promise',
      'localStorage',
      'addEventListener'
    ];
    
    const missingFeatures = requiredFeatures.filter(feature => !window[feature]);
    
    if (missingFeatures.length > 0) {
      throw new Error(`Your browser is missing required features: ${missingFeatures.join(', ')}`);
    }
  }

  /**
   * 初始化主题
   */
  initializeTheme() {
    // 从localStorage读取主题设置
    const savedTheme = localStorage.getItem('gag-recipes-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  /**
   * 初始化导航
   */
  initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
      
      // 点击菜单项后关闭移动菜单
      navMenu.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
    }
  }

  /**
   * 设置平滑滚动
   */
  setupSmoothScroll() {
    // 为所有内部链接添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /**
   * 设置事件监听器
   */
  setupEventListeners() {
    // 滚动事件
    window.addEventListener('scroll', this.throttle(this.handleScroll, 16));
    
    // 窗口大小改变事件
    window.addEventListener('resize', this.debounce(this.handleResize, 250));
    
    // FAQ折叠功能
    this.setupFAQHandlers();
    
    // 表单处理
    this.setupFormHandlers();
    
    // 键盘导航
    this.setupKeyboardNavigation();
  }

  /**
   * 处理滚动事件
   */
  handleScroll() {
    const scrollY = window.scrollY;
    
    // 更新导航栏样式
    this.updateNavigationOnScroll(scrollY);
    
    // 处理滚动显示动画
    this.handleScrollReveal(scrollY);
    
    // 更新当前活动的导航项
    this.updateActiveNavigation(scrollY);
  }

  /**
   * 更新导航栏滚动样式
   */
  updateNavigationOnScroll(scrollY) {
    const header = document.querySelector('.header');
    if (header) {
      if (scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }

  /**
   * 处理滚动显示动画
   */
  handleScrollReveal(scrollY) {
    const elements = document.querySelectorAll('.scroll-reveal:not(.revealed)');
    
    elements.forEach(element => {
      const elementTop = element.offsetTop;
      const elementHeight = element.offsetHeight;
      const windowHeight = window.innerHeight;
      
      if (scrollY + windowHeight > elementTop + elementHeight / 4) {
        element.classList.add('revealed');
      }
    });
  }

  /**
   * 更新当前活动的导航项
   */
  updateActiveNavigation(scrollY) {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 200;
      const sectionHeight = section.offsetHeight;
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  /**
   * 处理窗口大小改变
   */
  handleResize() {
    // 重新计算布局
    this.recalculateLayout();
    
    // 更新移动菜单状态
    this.updateMobileMenuState();
  }

  /**
   * 重新计算布局
   */
  recalculateLayout() {
    // 触发自定义事件，让其他模块知道需要重新计算布局
    window.dispatchEvent(new CustomEvent('layoutRecalculate'));
  }

  /**
   * 更新移动菜单状态
   */
  updateMobileMenuState() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (window.innerWidth > 768) {
      navToggle?.classList.remove('active');
      navMenu?.classList.remove('active');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  }

  /**
   * 设置FAQ处理器
   */
  setupFAQHandlers() {
    document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        
        // 关闭其他FAQ项
        document.querySelectorAll('.faq-question').forEach(otherButton => {
          if (otherButton !== button) {
            otherButton.setAttribute('aria-expanded', 'false');
          }
        });
        
        // 切换当前FAQ项
        button.setAttribute('aria-expanded', !isExpanded);
      });
    });
  }

  /**
   * 设置表单处理器
   */
  setupFormHandlers() {
    // 搜索表单处理
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', this.debounce((e) => {
        const query = e.target.value.toLowerCase().trim();
        this.handleSearch(query);
      }, this.config.debounceDelay));
    }
    
    // 过滤器处理
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
      select.addEventListener('change', () => {
        this.handleFilterChange();
      });
    });
  }

  /**
   * 处理搜索
   */
  handleSearch(query) {
    if (this.modules.database && typeof this.modules.database.search === 'function') {
      this.modules.database.search(query);
    }
  }

  /**
   * 处理过滤器改变
   */
  handleFilterChange() {
    const categoryFilter = document.getElementById('category-filter')?.value;
    const difficultyFilter = document.getElementById('difficulty-filter')?.value;
    
    if (this.modules.database && typeof this.modules.database.filter === 'function') {
      this.modules.database.filter({
        category: categoryFilter,
        difficulty: difficultyFilter
      });
    }
  }

  /**
   * 设置键盘导航
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // ESC键关闭移动菜单
      if (e.key === 'Escape') {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navMenu?.classList.contains('active')) {
          navToggle?.setAttribute('aria-expanded', 'false');
          navToggle?.classList.remove('active');
          navMenu?.classList.remove('active');
        }
      }
    });
  }

  /**
   * 初始化动画
   */
  initializeAnimations() {
    // 为页面元素添加动画类
    this.addAnimationClasses();
    
    // 设置交叉观察器用于滚动动画
    this.setupIntersectionObserver();
  }

  /**
   * 添加动画类
   */
  addAnimationClasses() {
    // 为卡片添加交错动画
    const cardGrids = document.querySelectorAll('.recipes-grid, .guide-grid, .tips-grid');
    cardGrids.forEach(grid => {
      grid.classList.add('stagger-animation');
    });
    
    // 为滚动显示元素添加类
    const scrollElements = document.querySelectorAll('.recipe-card, .guide-card, .tip-card, .faq-item');
    scrollElements.forEach(element => {
      element.classList.add('scroll-reveal');
    });
  }

  /**
   * 设置交叉观察器
   */
  setupIntersectionObserver() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });
      
      document.querySelectorAll('.scroll-reveal').forEach(element => {
        observer.observe(element);
      });
    }
  }

  /**
   * 显示加载状态
   */
  showLoadingState() {
    const loadingElement = document.createElement('div');
    loadingElement.id = 'app-loading';
    loadingElement.innerHTML = `
      <div class="loading-overlay">
        <div class="loading-spinner"></div>
        <p>GAGレシピを読み込み中...</p>
      </div>
    `;
    loadingElement.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(10, 10, 10, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
    `;
    document.body.appendChild(loadingElement);
  }

  /**
   * 隐藏加载状态
   */
  hideLoadingState() {
    const loadingElement = document.getElementById('app-loading');
    if (loadingElement) {
      loadingElement.style.opacity = '0';
      setTimeout(() => {
        loadingElement.remove();
      }, 300);
    }
  }

  /**
   * 显示错误状态
   */
  showErrorState(message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = `エラー: ${message}`;
    
    const container = document.querySelector('.container');
    if (container) {
      container.insertBefore(errorElement, container.firstChild);
    }
  }

  /**
   * 工具函数：防抖
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * 工具函数：节流
   */
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// 初始化应用程序
document.addEventListener('DOMContentLoaded', () => {
  window.gagApp = new GAGRecipeApp();
  window.gagApp.init();
});

// 导出到全局作用域以供其他脚本使用
window.GAGRecipeApp = GAGRecipeApp;