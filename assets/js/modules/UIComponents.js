/**
 * GAG Recipes - UI Components Module
 * UIコンポーネントモジュール：共通UI要素の管理とインタラクション
 */

class UIComponents {
  constructor() {
    this.modals = new Map();
    this.tooltips = new Map();
    this.animations = new Map();
    
    // バインドメソッド
    this.init = this.init.bind(this);
    this.handleIntersection = this.handleIntersection.bind(this);
    this.handleKeyboard = this.handleKeyboard.bind(this);
  }

  /**
   * UIコンポーネントを初期化
   */
  async init() {
    try {
      this.setupIntersectionObserver();
      this.setupTooltips();
      this.setupModals();
      this.setupKeyboardNavigation();
      this.setupAccessibility();
      this.setupThemeToggle();
      this.setupScrollToTop();
      this.initializeAnimations();
      console.log('UIComponents initialized');
    } catch (error) {
      console.error('Failed to initialize UIComponents:', error);
    }
  }

  /**
   * 交差観察者を設定（スクロールアニメーション用）
   */
  setupIntersectionObserver() {
    if (!('IntersectionObserver' in window)) {
      // フォールバック：すべての要素を即座に表示
      document.querySelectorAll('.scroll-reveal').forEach(element => {
        element.classList.add('revealed');
      });
      return;
    }

    this.intersectionObserver = new IntersectionObserver(
      this.handleIntersection,
      {
        threshold: [0.1, 0.3, 0.5],
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // 監視対象の要素を登録
    document.querySelectorAll('.scroll-reveal').forEach(element => {
      this.intersectionObserver.observe(element);
    });
  }

  /**
   * 交差イベントを処理
   */
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        
        // アニメーションクラスを追加
        element.classList.add('revealed');
        
        // 交差観察を停止
        this.intersectionObserver.unobserve(element);
        
        // カスタムアニメーションがある場合は実行
        const animationType = element.dataset.animation;
        if (animationType && this.animations.has(animationType)) {
          this.animations.get(animationType)(element);
        }
      }
    });
  }

  /**
   * ツールチップを設定
   */
  setupTooltips() {
    // ツールチップ要素を作成
    this.createTooltipContainer();

    // ツールチップ属性を持つ要素にイベントを追加
    document.querySelectorAll('[data-tooltip]').forEach(element => {
      this.addTooltipEvents(element);
    });
  }

  /**
   * ツールチップコンテナを作成
   */
  createTooltipContainer() {
    if (document.getElementById('tooltip-container')) return;

    const container = document.createElement('div');
    container.id = 'tooltip-container';
    container.className = 'tooltip-container';
    container.style.cssText = `
      position: absolute;
      z-index: var(--z-tooltip);
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.2s ease;
    `;
    document.body.appendChild(container);
  }

  /**
   * 要素にツールチップイベントを追加
   */
  addTooltipEvents(element) {
    let tooltipTimeout;

    element.addEventListener('mouseenter', (e) => {
      tooltipTimeout = setTimeout(() => {
        this.showTooltip(e.target, e.target.dataset.tooltip);
      }, 500);
    });

    element.addEventListener('mouseleave', () => {
      clearTimeout(tooltipTimeout);
      this.hideTooltip();
    });

    element.addEventListener('mousemove', (e) => {
      this.updateTooltipPosition(e);
    });

    // キーボードサポート
    element.addEventListener('focus', (e) => {
      this.showTooltip(e.target, e.target.dataset.tooltip);
    });

    element.addEventListener('blur', () => {
      this.hideTooltip();
    });
  }

  /**
   * ツールチップを表示
   */
  showTooltip(element, text) {
    const container = document.getElementById('tooltip-container');
    if (!container || !text) return;

    container.innerHTML = `
      <div class="tooltip-content">
        ${text}
      </div>
    `;

    container.style.opacity = '1';
    
    // 位置を調整
    this.positionTooltip(container, element);
  }

  /**
   * ツールチップを非表示
   */
  hideTooltip() {
    const container = document.getElementById('tooltip-container');
    if (container) {
      container.style.opacity = '0';
    }
  }

  /**
   * ツールチップの位置を更新
   */
  updateTooltipPosition(event) {
    const container = document.getElementById('tooltip-container');
    if (!container || container.style.opacity === '0') return;

    container.style.left = `${event.pageX + 10}px`;
    container.style.top = `${event.pageY - 30}px`;
  }

  /**
   * ツールチップの位置を設定
   */
  positionTooltip(container, element) {
    const rect = element.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    let left = rect.left + (rect.width / 2) - (containerRect.width / 2);
    let top = rect.top - containerRect.height - 10;

    // 画面外に出る場合の調整
    if (left < 10) left = 10;
    if (left + containerRect.width > window.innerWidth - 10) {
      left = window.innerWidth - containerRect.width - 10;
    }
    if (top < 10) {
      top = rect.bottom + 10;
    }

    container.style.left = `${left}px`;
    container.style.top = `${top}px`;
  }

  /**
   * モーダルを設定
   */
  setupModals() {
    // モーダルトリガーにイベントを追加
    document.querySelectorAll('[data-modal]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.dataset.modal;
        this.openModal(modalId);
      });
    });

    // モーダル内のクローズボタン
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-close') || 
          e.target.classList.contains('modal-backdrop')) {
        this.closeAllModals();
      }
    });
  }

  /**
   * モーダルを開く
   */
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
      console.warn(`Modal with id "${modalId}" not found`);
      return;
    }

    // バックドロップを作成
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: var(--z-modal-backdrop);
      opacity: 0;
      transition: opacity 0.3s ease;
    `;

    document.body.appendChild(backdrop);
    
    // モーダルを表示
    modal.style.display = 'flex';
    modal.style.zIndex = 'var(--z-modal)';
    modal.classList.add('modal-open');
    
    // アニメーション
    requestAnimationFrame(() => {
      backdrop.style.opacity = '1';
      modal.querySelector('.modal-content')?.classList.add('scale-in');
    });

    // スクロールを無効化
    document.body.style.overflow = 'hidden';
    
    // フォーカス管理
    this.trapFocus(modal);
    
    this.modals.set(modalId, { modal, backdrop });
  }

  /**
   * すべてのモーダルを閉じる
   */
  closeAllModals() {
    this.modals.forEach((modalData, modalId) => {
      this.closeModal(modalId);
    });
  }

  /**
   * 特定のモーダルを閉じる
   */
  closeModal(modalId) {
    const modalData = this.modals.get(modalId);
    if (!modalData) return;

    const { modal, backdrop } = modalData;

    // アニメーション
    backdrop.style.opacity = '0';
    modal.querySelector('.modal-content')?.classList.remove('scale-in');

    setTimeout(() => {
      modal.style.display = 'none';
      modal.classList.remove('modal-open');
      backdrop.remove();
      document.body.style.overflow = '';
    }, 300);

    this.modals.delete(modalId);
  }

  /**
   * フォーカストラップ
   */
  trapFocus(container) {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    firstElement.focus();

    container.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });
  }

  /**
   * キーボードナビゲーションを設定
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', this.handleKeyboard);
  }

  /**
   * キーボードイベントを処理
   */
  handleKeyboard(event) {
    switch (event.key) {
      case 'Escape':
        this.closeAllModals();
        break;
      
      case 'ArrowUp':
      case 'ArrowDown':
        if (event.target.matches('.nav-link, .recipe-card, .guide-card')) {
          event.preventDefault();
          this.navigateVertically(event.target, event.key === 'ArrowDown');
        }
        break;
      
      case 'Home':
        if (event.ctrlKey) {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      
      case 'End':
        if (event.ctrlKey) {
          event.preventDefault();
          window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
        break;
    }
  }

  /**
   * 垂直ナビゲーション
   */
  navigateVertically(currentElement, moveDown) {
    const container = currentElement.closest('.nav-list, .recipes-grid, .guide-grid, .tips-grid');
    if (!container) return;

    const focusableElements = Array.from(container.querySelectorAll('.nav-link, .recipe-card, .guide-card, .tip-card'));
    const currentIndex = focusableElements.indexOf(currentElement);
    
    if (currentIndex === -1) return;

    let nextIndex;
    if (moveDown) {
      nextIndex = currentIndex + 1;
      if (nextIndex >= focusableElements.length) nextIndex = 0;
    } else {
      nextIndex = currentIndex - 1;
      if (nextIndex < 0) nextIndex = focusableElements.length - 1;
    }

    focusableElements[nextIndex].focus();
  }

  /**
   * アクセシビリティを設定
   */
  setupAccessibility() {
    // 高コントラストモード検出
    if (window.matchMedia && window.matchMedia('(prefers-contrast: high)').matches) {
      document.documentElement.classList.add('high-contrast');
    }

    // 動きの削減設定検出
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduced-motion');
    }

    // フォーカス表示の改善
    this.setupFocusManagement();

    // スクリーンリーダー用のライブリージョン
    this.setupLiveRegions();
  }

  /**
   * フォーカス管理を設定
   */
  setupFocusManagement() {
    // マウス使用時はフォーカスリングを非表示
    document.addEventListener('mousedown', () => {
      document.body.classList.add('using-mouse');
    });

    // キーボード使用時はフォーカスリングを表示
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.remove('using-mouse');
      }
    });
  }

  /**
   * ライブリージョンを設定
   */
  setupLiveRegions() {
    // ライブリージョンが存在しない場合は作成
    if (!document.getElementById('live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'live-region';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }
  }

  /**
   * ライブリージョンにメッセージを通知
   */
  announceToScreenReader(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
      
      // メッセージをクリア
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }
  }

  /**
   * テーマ切り替えを設定
   */
  setupThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('gag-recipes-theme', newTheme);
      
      // アクセシビリティ通知
      this.announceToScreenReader(`テーマを${newTheme === 'dark' ? 'ダーク' : 'ライト'}モードに変更しました`);
    });
  }

  /**
   * トップに戻るボタンを設定
   */
  setupScrollToTop() {
    // ボタンを作成
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.id = 'scroll-to-top';
    scrollToTopBtn.className = 'scroll-to-top-btn';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.setAttribute('aria-label', 'ページの先頭に戻る');
    scrollToTopBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 50px;
      height: 50px;
      border: none;
      border-radius: 50%;
      background: var(--gradient-primary);
      color: white;
      font-size: 20px;
      cursor: pointer;
      z-index: var(--z-fixed);
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      box-shadow: var(--shadow-lg);
    `;

    document.body.appendChild(scrollToTopBtn);

    // スクロールイベントで表示/非表示を制御
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
      } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
      }
    });

    // クリックイベント
    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /**
   * アニメーションを初期化
   */
  initializeAnimations() {
    // カスタムアニメーションを登録
    this.animations.set('countUp', this.createCountUpAnimation);
    this.animations.set('typewriter', this.createTypewriterAnimation);
    this.animations.set('parallax', this.createParallaxAnimation);

    // 数値カウントアップアニメーション用の要素を検索
    document.querySelectorAll('[data-animation="countUp"]').forEach(element => {
      this.intersectionObserver?.observe(element);
    });
  }

  /**
   * カウントアップアニメーションを作成
   */
  createCountUpAnimation(element) {
    const target = parseInt(element.textContent) || 0;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const animate = () => {
      current += step;
      if (current >= target) {
        element.textContent = target.toLocaleString('ja-JP');
        return;
      }
      element.textContent = Math.floor(current).toLocaleString('ja-JP');
      requestAnimationFrame(animate);
    };

    animate();
  }

  /**
   * タイプライターアニメーションを作成
   */
  createTypewriterAnimation(element) {
    const text = element.textContent;
    const speed = 50;
    let i = 0;

    element.textContent = '';
    element.style.borderRight = '2px solid var(--color-accent-primary)';

    const type = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        // カーソルの点滅効果
        setInterval(() => {
          element.style.borderRight = element.style.borderRight === 'none' 
            ? '2px solid var(--color-accent-primary)' 
            : 'none';
        }, 500);
      }
    };

    type();
  }

  /**
   * パララックスアニメーションを作成
   */
  createParallaxAnimation(element) {
    const speed = parseFloat(element.dataset.speed) || 0.5;
    
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * speed;
      element.style.transform = `translateY(${parallax}px)`;
    });
  }

  /**
   * 通知を表示
   */
  showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span class="notification-message">${message}</span>
      <button class="notification-close" aria-label="通知を閉じる">&times;</button>
    `;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      border-radius: 8px;
      color: white;
      z-index: var(--z-tooltip);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 400px;
      box-shadow: var(--shadow-lg);
    `;

    // タイプ別のスタイル
    switch (type) {
      case 'success':
        notification.style.background = 'var(--color-accent-tertiary)';
        break;
      case 'error':
        notification.style.background = '#ef4444';
        break;
      case 'warning':
        notification.style.background = '#f59e0b';
        break;
      default:
        notification.style.background = 'var(--color-accent-primary)';
    }

    document.body.appendChild(notification);

    // アニメーション
    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });

    // 閉じるボタンのイベント
    notification.querySelector('.notification-close').addEventListener('click', () => {
      this.hideNotification(notification);
    });

    // 自動で閉じる
    setTimeout(() => {
      this.hideNotification(notification);
    }, duration);

    return notification;
  }

  /**
   * 通知を非表示
   */
  hideNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }

  /**
   * ローディング状態を表示
   */
  showLoading(container, message = '読み込み中...') {
    const loadingElement = document.createElement('div');
    loadingElement.className = 'loading-state';
    loadingElement.innerHTML = `
      <div class="loading-spinner"></div>
      <p>${message}</p>
    `;
    
    container.innerHTML = '';
    container.appendChild(loadingElement);
  }

  /**
   * エラー状態を表示
   */
  showError(container, message = 'エラーが発生しました') {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-state';
    errorElement.innerHTML = `
      <div class="error-icon">⚠️</div>
      <h3>エラー</h3>
      <p>${message}</p>
      <button class="btn btn-primary retry-btn">再試行</button>
    `;
    
    container.innerHTML = '';
    container.appendChild(errorElement);
    
    return errorElement.querySelector('.retry-btn');
  }

  /**
   * 空の状態を表示
   */
  showEmpty(container, message = 'データがありません', icon = '📭') {
    const emptyElement = document.createElement('div');
    emptyElement.className = 'empty-state';
    emptyElement.innerHTML = `
      <div class="empty-icon">${icon}</div>
      <h3>データなし</h3>
      <p>${message}</p>
    `;
    
    container.innerHTML = '';
    container.appendChild(emptyElement);
  }

  /**
   * リソースを解放
   */
  destroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    
    document.removeEventListener('keydown', this.handleKeyboard);
    
    this.modals.clear();
    this.tooltips.clear();
    this.animations.clear();
  }
}

// モジュールをグローバルスコープに登録
window.UIComponents = UIComponents;