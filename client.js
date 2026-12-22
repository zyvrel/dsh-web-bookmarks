window.__ModuleLoader__.load({
  id: '@local/web-bookmarks',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useMemo, useRef, useState } = React;

    const NS = 'webBookmarks';
    const PANEL_ID = 'web-bookmarks';
    const STORAGE_KEY = 'dsh.web-bookmarks.v1';
    const DRAFT_KEY = 'dsh.web-bookmarks.draft.v1';
    const MAX_TITLE = 80;
    const MAX_URL = 2048;

    const zh = {
      'panel.label': '浏览器',
      'page.title': '常用网页',
      'page.subtitle': '把常逛的网站收在手边，点一下就能在右侧内置浏览器中打开。',
      'form.heading.add': '收藏新网页',
      'form.heading.edit': '编辑收藏',
      'form.addLabel': '收藏新网页',
      'form.editLabel': '编辑收藏',
      'form.editing': '正在编辑「{title}」',
      'field.title': '名称（可选）',
      'field.titlePlaceholder': '留空则使用网站域名',
      'field.url': '网址',
      'field.urlPlaceholder': 'https://example.com',
      'action.add': '收藏网页',
      'action.save': '保存修改',
      'action.cancel': '取消',
      'error.url.required': '请输入要收藏的网址。',
      'error.url.invalid': '网址格式不正确，请检查后再试。',
      'error.url.protocol': '只支持 http:// 或 https:// 开头的网页。',
      'error.url.credentials': '请不要收藏包含用户名或密码的网址。',
      'error.url.duplicate': '这个网址已经在收藏里了。',
      'storage.save.error': '无法保存到当前浏览器的本地存储。你仍可管理收藏，但关闭页面后改动可能丢失。',
      'storage.read.error': '无法读取或校验已保存的收藏，数据可能已损坏。下一次成功保存会重新写入列表。',
      'storage.unavailable.error': '无法访问当前浏览器的本地存储，收藏可能无法保存。',
      'list.heading': '我的收藏',
      'list.count.one': '{count} 个收藏',
      'list.count.other': '{count} 个收藏',
      'list.filtered': '显示 {shown} 个，共 {total} 个',
      'search.label': '搜索收藏',
      'search.placeholder': '搜索名称或网址',
      'search.clear': '清除搜索',
      'search.noResults': '没有找到与「{query}」匹配的收藏。',
      'search.noResultsHint': '换个关键词试试，或清除搜索查看全部。',
      'empty.title': '还没有收藏的网页',
      'empty.body': '在上方填写网址，收藏后会出现在这里。',
      'empty.action': '收藏第一个网页',
      'card.open': '在内置浏览器中打开 {title}',
      'card.edit': '编辑 {title}',
      'card.delete': '删除 {title}',
      'delete.promptTitle': '删除「{title}」？',
      'delete.hint': '此操作无法撤销。',
      'delete.cancel': '保留',
      'delete.confirm': '删除',
      'notice.added': '已收藏「{title}」',
      'notice.updated': '已更新「{title}」',
      'notice.deleted': '已删除「{title}」',
      'notice.dismiss': '关闭提示',
      'open.error': '无法打开内置浏览器，请稍后重试。',
      'discard.confirm': '放弃当前尚未保存的修改？',
    };

    const en = {
      'panel.label': 'Browser',
      'page.title': 'Web bookmarks',
      'page.subtitle': 'Keep the sites you visit often close at hand. Click one to open it in the built-in browser on the right.',
      'form.heading.add': 'Add a web page',
      'form.heading.edit': 'Edit bookmark',
      'form.addLabel': 'Add a web page',
      'form.editLabel': 'Edit bookmark',
      'form.editing': 'Editing “{title}”',
      'field.title': 'Name (optional)',
      'field.titlePlaceholder': 'Defaults to the site domain',
      'field.url': 'URL',
      'field.urlPlaceholder': 'https://example.com',
      'action.add': 'Save bookmark',
      'action.save': 'Save changes',
      'action.cancel': 'Cancel',
      'error.url.required': 'Enter a web address to save.',
      'error.url.invalid': 'That doesn’t look like a valid web address. Check it and try again.',
      'error.url.protocol': 'Only http:// and https:// web addresses are supported.',
      'error.url.credentials': 'Remove the username or password from this address before saving.',
      'error.url.duplicate': 'That address is already in your bookmarks.',
      'storage.save.error': 'Couldn’t save to this browser’s local storage. You can keep managing bookmarks, but changes may be lost when this page closes.',
      'storage.read.error': 'Saved bookmarks couldn’t be read or validated. The stored data may be damaged. The next successful save will rewrite the list.',
      'storage.unavailable.error': 'This browser’s local storage is unavailable. Bookmarks may not be saved.',
      'list.heading': 'My bookmarks',
      'list.count.one': '{count} bookmark',
      'list.count.other': '{count} bookmarks',
      'list.filtered': 'Showing {shown} of {total}',
      'search.label': 'Search bookmarks',
      'search.placeholder': 'Search names or URLs',
      'search.clear': 'Clear search',
      'search.noResults': 'No bookmarks match “{query}”.',
      'search.noResultsHint': 'Try another search, or clear it to see everything.',
      'empty.title': 'No bookmarks yet',
      'empty.body': 'Add a web address above and it will appear here.',
      'empty.action': 'Add your first bookmark',
      'card.open': 'Open {title} in the built-in browser',
      'card.edit': 'Edit {title}',
      'card.delete': 'Delete {title}',
      'delete.promptTitle': 'Delete “{title}”?',
      'delete.hint': 'This can’t be undone.',
      'delete.cancel': 'Keep',
      'delete.confirm': 'Delete',
      'notice.added': 'Saved “{title}”',
      'notice.updated': 'Updated “{title}”',
      'notice.deleted': 'Deleted “{title}”',
      'notice.dismiss': 'Dismiss notification',
      'open.error': 'Couldn’t open the built-in browser. Try again.',
      'discard.confirm': 'Discard the unsaved changes?',
    };

    const CSS = `
      .wb-page,
      .wb-page * {
        box-sizing: border-box;
      }

      .wb-page {
        flex: 1 1 auto;
        height: 100%;
        min-height: 0;
        overflow-y: auto;
        padding: 0 clamp(18px, 4vw, 48px) 36px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
      }

      .wb-shell {
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        padding-top: 28px;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .wb-head {
        min-width: 0;
      }

      .wb-title {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
      }

      .wb-subtitle {
        margin: 4px 0 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--dsw-alias-label-secondary);
      }

      .wb-banner {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 10px 12px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent);
        border-radius: 10px;
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-layer-1));
        color: var(--dsw-alias-label-primary);
        font-size: 12px;
        line-height: 18px;
      }

      .wb-banner svg {
        flex: none;
        margin-top: 2px;
        color: var(--dsw-alias-state-error-primary);
      }

      .wb-form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px 18px 18px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        background: var(--dsw-alias-bg-layer-1);
        transition: border-color 160ms ease, box-shadow 160ms ease;
      }

      .wb-form:focus-within {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
      }

      .wb-form[data-editing='true'] {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 48%, var(--dsw-alias-border-l2));
      }

      .wb-form-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 10px;
        min-width: 0;
      }

      .wb-form-badge {
        flex: none;
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        color: var(--dsw-alias-brand-primary);
      }

      .wb-form-title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        line-height: 20px;
      }

      .wb-form-editing {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }

      .wb-fields {
        display: flex;
        flex-wrap: wrap;
        align-items: end;
        gap: 10px;
      }

      .wb-field {
        flex: 1 1 160px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }

      .wb-field:nth-child(2) {
        flex: 2 1 260px;
      }

      .wb-label {
        font-size: 12px;
        font-weight: 500;
        line-height: 16px;
        color: var(--dsw-alias-label-secondary);
      }

      .wb-input {
        width: 100%;
        height: 36px;
        margin: 0;
        padding: 0 11px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 9px;
        outline: none;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        line-height: 20px;
        transition: border-color 140ms ease, box-shadow 140ms ease;
      }

      .wb-input::placeholder {
        color: var(--dsw-alias-label-secondary);
        opacity: 1;
      }

      .wb-input:focus {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent);
      }

      .wb-input[aria-invalid='true'] {
        border-color: var(--dsw-alias-state-error-primary);
      }

      .wb-form-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 36px;
      }

      .wb-btn {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 36px;
        padding: 0 14px;
        border: 1px solid transparent;
        border-radius: 9px;
        color: var(--dsw-alias-label-primary);
        background: transparent;
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        line-height: 20px;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }

      .wb-btn:focus-visible,
      .wb-iconbtn:focus-visible,
      .wb-card-link:focus-visible,
      .wb-search-clear:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }

      .wb-btn:disabled {
        opacity: 0.42;
        cursor: default;
      }

      .wb-btn-primary {
        border-color: transparent;
        background: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-bg-base);
      }

      .wb-btn-secondary {
        border-color: var(--dsw-alias-border-l2);
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
      }

      .wb-btn-danger {
        border-color: transparent;
        background: var(--dsw-alias-state-error-primary);
        color: var(--dsw-alias-bg-base);
      }

      .wb-btn-small {
        height: 30px;
        padding: 0 10px;
        border-radius: 8px;
        font-size: 12px;
      }

      .wb-form-error {
        display: flex;
        align-items: flex-start;
        gap: 6px;
        margin-top: -2px;
        color: var(--dsw-alias-state-error-primary);
        font-size: 12px;
        font-weight: 500;
        line-height: 18px;
      }

      .wb-form-error svg {
        flex: none;
        margin-top: 2px;
      }

      .wb-notice {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 36px;
        padding: 5px 7px 5px 11px;
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, transparent);
        border-radius: 10px;
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, var(--dsw-alias-bg-layer-1));
        font-size: 12px;
        line-height: 18px;
      }

      .wb-notice-icon {
        flex: none;
        display: grid;
        place-items: center;
        color: var(--dsw-alias-state-success-primary);
      }

      .wb-notice-text {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .wb-notice-close {
        flex: none;
      }

      .wb-list-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px 12px;
        margin-top: 4px;
      }

      .wb-list-heading {
        display: flex;
        align-items: baseline;
        gap: 8px;
        min-width: 0;
      }

      .wb-list-title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        line-height: 22px;
      }

      .wb-count {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        font-variant-numeric: tabular-nums;
      }

      .wb-search {
        display: flex;
        align-items: center;
        gap: 7px;
        height: 34px;
        width: clamp(200px, 31vw, 300px);
        max-width: 100%;
        padding: 0 7px 0 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 9px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary);
        transition: border-color 140ms ease, box-shadow 140ms ease;
      }

      .wb-search:focus-within {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent);
      }

      .wb-search > svg {
        flex: none;
      }

      .wb-search input {
        flex: 1;
        min-width: 0;
        height: 100%;
        margin: 0;
        padding: 0;
        border: 0;
        outline: none;
        background: transparent;
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        line-height: 20px;
      }

      .wb-search input::placeholder {
        color: var(--dsw-alias-label-secondary);
        opacity: 1;
      }

      .wb-search input::-webkit-search-cancel-button {
        display: none;
      }

      .wb-search-clear {
        flex: none;
        display: grid;
        place-items: center;
        width: 22px;
        height: 22px;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
      }

      .wb-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr));
        align-items: start;
        gap: 12px;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .wb-grid-item {
        display: flex;
        min-width: 0;
      }

      .wb-card {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1);
        transition: border-color 140ms ease, background-color 140ms ease;
      }

      .wb-card:hover {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l2));
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 92%, var(--dsw-alias-bg-layer-2));
      }

      .wb-card[data-editing='true'] {
        border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 50%, var(--dsw-alias-border-l2));
      }

      .wb-card-main {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 2px;
        padding: 6px 6px 6px 4px;
      }

      .wb-card-link {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px;
        border-radius: 9px;
        color: inherit;
        text-decoration: none;
        outline: none;
      }

      .wb-favicon {
        flex: none;
        width: 32px;
        height: 32px;
        border-radius: 8px;
      }

      .wb-favicon-img {
        display: block;
        padding: 4px;
        border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-base);
        object-fit: contain;
      }

      .wb-favicon-fallback {
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-2));
        color: var(--dsw-alias-brand-primary);
        font-size: 14px;
        font-weight: 650;
        line-height: 1;
      }

      .wb-card-copy {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .wb-card-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--dsw-alias-label-primary);
        font-size: 13px;
        font-weight: 600;
        line-height: 18px;
        transition: color 140ms ease;
      }

      .wb-card-url {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        line-height: 16px;
      }

      .wb-card-arrow {
        flex: none;
        display: grid;
        place-items: center;
        color: var(--dsw-alias-label-secondary);
        opacity: 0.66;
        transition: color 140ms ease, opacity 140ms ease;
      }

      .wb-card-link:hover .wb-card-title,
      .wb-card-link:hover .wb-card-arrow {
        color: var(--dsw-alias-brand-primary);
      }

      .wb-card-link:hover .wb-card-arrow {
        opacity: 1;
      }

      .wb-card-actions {
        flex: none;
        display: flex;
        align-items: center;
        gap: 1px;
        opacity: 0.84;
        transition: opacity 140ms ease;
      }

      .wb-card:hover .wb-card-actions,
      .wb-card:focus-within .wb-card-actions {
        opacity: 1;
      }

      .wb-iconbtn {
        flex: none;
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        padding: 0;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
        transition: background-color 140ms ease, color 140ms ease;
      }

      .wb-iconbtn-danger:hover {
        color: var(--dsw-alias-state-error-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent);
      }

      .wb-confirm {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 10px 12px;
        border-top: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 20%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, var(--dsw-alias-bg-layer-1));
      }

      .wb-confirm-text {
        flex: 1 1 124px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 1px;
      }

      .wb-confirm-question {
        font-size: 12px;
        font-weight: 600;
        line-height: 18px;
      }

      .wb-confirm-hint {
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        line-height: 16px;
      }

      .wb-confirm-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-left: auto;
      }

      .wb-empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 230px;
        padding: 36px 20px 38px;
        border: 1px dashed var(--dsw-alias-border-l2);
        border-radius: 16px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 58%, transparent);
        text-align: center;
      }

      .wb-empty-mark {
        display: grid;
        place-items: center;
        width: 46px;
        height: 46px;
        margin-bottom: 4px;
        border-radius: 14px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
        color: var(--dsw-alias-brand-primary);
      }

      .wb-empty-title {
        max-width: 540px;
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        line-height: 22px;
        overflow-wrap: anywhere;
      }

      .wb-empty-body {
        max-width: 380px;
        margin: 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }

      .wb-empty-action {
        margin-top: 8px;
      }

      @media (hover: hover) {
        .wb-btn-primary:hover:not(:disabled) {
          background: color-mix(in srgb, var(--dsw-alias-brand-primary) 86%, var(--dsw-alias-label-primary));
        }

        .wb-btn-secondary:hover:not(:disabled) {
          background: var(--dsw-alias-bg-layer-2);
        }

        .wb-btn-danger:hover:not(:disabled) {
          background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 86%, var(--dsw-alias-label-primary));
        }

        .wb-iconbtn:hover {
          background: var(--dsw-alias-bg-layer-2);
          color: var(--dsw-alias-label-primary);
        }

        .wb-iconbtn-danger:hover {
          color: var(--dsw-alias-state-error-primary);
          background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent);
        }

        .wb-search-clear:hover {
          background: var(--dsw-alias-bg-layer-2);
          color: var(--dsw-alias-label-primary);
        }
      }

      @media (max-width: 720px) {
        .wb-shell {
          padding-top: 22px;
        }

        .wb-form {
          padding: 14px;
          border-radius: 14px;
        }

        .wb-fields {
          flex-direction: column;
          align-items: stretch;
        }

        .wb-field,
        .wb-field:nth-child(2) {
          flex: 0 0 auto;
          width: 100%;
        }

        .wb-form-actions {
          height: auto;
          justify-content: flex-end;
          padding-top: 2px;
        }

        .wb-search {
          width: 100%;
        }

        .wb-list-head {
          align-items: stretch;
        }
      }

      @media (max-width: 480px) {
        .wb-page {
          padding-right: 16px;
          padding-left: 16px;
        }

        .wb-form-actions {
          flex-wrap: wrap;
        }

        .wb-form-actions .wb-btn {
          flex: 1 1 auto;
        }

        .wb-empty {
          min-height: 210px;
          padding: 28px 16px 30px;
        }
      }

      @media (pointer: coarse) {
        .wb-input,
        .wb-search input {
          font-size: 16px;
        }

        .wb-iconbtn {
          width: 44px;
          height: 44px;
        }

        .wb-search {
          height: 44px;
        }

        .wb-search-clear {
          width: 36px;
          height: 36px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .wb-page *,
        .wb-page *::before,
        .wb-page *::after {
          transition: none !important;
        }
      }
    `;

    function cleanTitle(value) {
      return Array.from(String(value == null ? '' : value).trim()).slice(0, MAX_TITLE).join('');
    }

    function normalizeWebAddress(raw) {
      const text = typeof raw === 'string' ? raw.trim() : '';
      if (!text) return { error: 'required' };
      if (text.length > MAX_URL) return { error: 'invalid' };

      let candidate = text;
      if (/^(javascript|data|vbscript|file|ftp|mailto|tel|about|blob|chrome|edge|ws|wss):/i.test(text)) {
        return { error: 'protocol' };
      }
      if (/^https?:/i.test(text) && !/^https?:\/\//i.test(text)) {
        return { error: 'invalid' };
      }
      if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(text)) {
        candidate = 'https://' + text;
      }

      let parsed;
      try {
        parsed = new URL(candidate);
      } catch (_error) {
        return { error: 'invalid' };
      }

      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return { error: 'protocol' };
      if (!parsed.hostname) return { error: 'invalid' };
      if (parsed.username || parsed.password) return { error: 'credentials' };
      if (parsed.href.length > MAX_URL) return { error: 'invalid' };

      return {
        value: parsed.href,
        host: parsed.hostname.replace(/^www\./i, '') || parsed.hostname,
      };
    }

    function displayAddress(value) {
      try {
        const parsed = new URL(value);
        const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
        return parsed.host + path + parsed.search + parsed.hash;
      } catch (_error) {
        return value;
      }
    }

    function faviconSource(value) {
      try {
        const parsed = new URL(value);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
        return parsed.origin + '/favicon.ico';
      } catch (_error) {
        return '';
      }
    }

    function firstGlyph(value) {
      const characters = Array.from(String(value || '').trim());
      return characters.length > 0 ? characters[0].toUpperCase() : '·';
    }

    function createBookmarkId() {
      try {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
          return window.crypto.randomUUID();
        }
      } catch (_error) {
        // Fall through to a timestamp-based id when randomUUID is unavailable.
      }
      return 'bm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }

    function readStoredBookmarks() {
      let raw;
      try {
        raw = window.localStorage.getItem(STORAGE_KEY);
      } catch (_error) {
        return { items: [], issue: 'unavailable' };
      }
      if (raw === null) return { items: [], issue: null };

      let decoded;
      try {
        decoded = JSON.parse(raw);
      } catch (_error) {
        return { items: [], issue: 'invalid' };
      }
      if (!Array.isArray(decoded)) return { items: [], issue: 'invalid' };

      const items = [];
      const seen = new Set();
      for (const value of decoded) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
        if (typeof value.id !== 'string' || value.id.length === 0 || value.id.length > 120) continue;
        if (typeof value.url !== 'string') continue;
        const normalized = normalizeWebAddress(value.url);
        if (!normalized.value || seen.has(normalized.value)) continue;
        seen.add(normalized.value);

        const rawTitle = typeof value.title === 'string' ? cleanTitle(value.title) : '';
        const createdAt = typeof value.createdAt === 'number' && Number.isFinite(value.createdAt) ? value.createdAt : 0;
        items.push({
          id: value.id,
          title: rawTitle || normalized.host,
          url: normalized.value,
          createdAt,
        });
      }
      items.sort((a, b) => b.createdAt - a.createdAt);
      return { items, issue: items.length !== decoded.length ? 'partial' : null };
    }

    function writeStoredBookmarks(items) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        return true;
      } catch (_error) {
        return false;
      }
    }

    function readStoredDraft() {
      try {
        const raw = window.sessionStorage.getItem(DRAFT_KEY);
        if (!raw) return null;
        const value = JSON.parse(raw);
        if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
        if (typeof value.bookmarkId !== 'string' || typeof value.title !== 'string' || typeof value.url !== 'string') return null;
        return { bookmarkId: value.bookmarkId, title: value.title, url: value.url };
      } catch (_error) {
        return null;
      }
    }

    function writeStoredDraft(draft) {
      try {
        window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch (_error) {
        // Draft preservation is best-effort; the edit fields still work without storage.
      }
    }

    function clearStoredDraft() {
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch (_error) {
        // Ignore storage restrictions when clearing an optional draft.
      }
    }

    function createBuiltInBrowserOpener(ctx, feedback) {
      const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
      let requestSerial = 0;

      const currentPanelId = () => {
        try {
          const panelInfo = ctx.layout.panelInfo;
          if (!panelInfo || typeof panelInfo.getSnapshot !== 'function') return null;
          const snapshot = panelInfo.getSnapshot();
          return snapshot ? snapshot.activePanelId : null;
        } catch (_error) {
          return null;
        }
      };

      return async function openInBuiltInBrowser(url) {
        const request = ++requestSerial;
        if (!ctx.sidebarRightTabs.get('browser')) return { ok: false, reason: 'unavailable' };

        try {
          ctx.layout.selectPanel(null);
        } catch (_error) {
          return { ok: false, reason: 'failed' };
        }

        const startedAt = Date.now();
        const deadline = startedAt + 5000;
        let triedStartingSession = false;

        while (Date.now() < deadline) {
          if (request !== requestSerial) return { ok: false, reason: 'cancelled' };
          if (currentPanelId() !== null) return { ok: false, reason: 'cancelled' };
          try {
            ctx.sidebarRight.openTab('browser', { params: { url } });
            return { ok: true };
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error || '');
            if (!message.includes('no session surface is mounted')) break;
          }

          if (!triedStartingSession && Date.now() - startedAt >= 300 && ctx.sidebarRight.mounted.getSnapshot() === undefined) {
            triedStartingSession = true;
            const workspace = typeof ctx.get === 'function' ? ctx.get('uiWorkspace') : undefined;
            try {
              workspace?.startSession?.();
            } catch (_error) {
              // The retry loop reports a failure if no session becomes available.
            }
          }
          await sleep(60);
        }

        if (request === requestSerial && currentPanelId() === null) {
          feedback.openError = true;
          try {
            ctx.layout.selectPanel(PANEL_ID);
          } catch (_error) {
            // The original panel already disappears from view when selecting the conversation fails.
          }
          return { ok: false, reason: 'failed' };
        }
        return { ok: false, reason: 'cancelled' };
      };
    }

    function prefersReducedMotion() {
      try {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch (_error) {
        return false;
      }
    }

    function BrowserIcon({ size = 16 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M6.5 3.75h11a1.5 1.5 0 0 1 1.5 1.5V20.5l-7-4.2-7 4.2V5.25a1.5 1.5 0 0 1 1.5-1.5Z' }),
      h('path', { d: 'M9.25 9.1h5.5' }));
    }

    function PlusIcon({ size = 16 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M12 5v14M5 12h14' }));
    }

    function SearchIcon({ size = 15 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('circle', { cx: 10.8, cy: 10.8, r: 6.3 }),
      h('path', { d: 'm15.5 15.5 4.1 4.1' }));
    }

    function PencilIcon({ size = 14 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'm4.7 19.3.4-4.2L16.1 4.1a1.9 1.9 0 0 1 2.7 0l1.1 1.1a1.9 1.9 0 0 1 0 2.7L8.9 18.9l-4.2.4Z' }),
      h('path', { d: 'm14.7 5.5 3.8 3.8' }));
    }

    function TrashIcon({ size = 14 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M4.5 7h15M9.5 7V4.8h5V7M6.7 7l.8 12.2h9l.8-12.2M10 10.5v5M14 10.5v5' }));
    }

    function CloseIcon({ size = 12 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.9,
        strokeLinecap: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M6 6l12 12M18 6 6 18' }));
    }

    function BuiltInBrowserIcon({ size = 14 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('rect', { x: 3.5, y: 4.5, width: 17, height: 15, rx: 2.2 }),
      h('path', { d: 'M14.5 4.5v15' }),
      h('path', { d: 'M6.7 8.6h4.4M6.7 11.5h3.1' }));
    }

    function CheckIcon({ size = 15 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'm5 12.6 4.3 4.2L19 6.8' }));
    }

    function AlertIcon({ size = 14 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('circle', { cx: 12, cy: 12, r: 9 }),
      h('path', { d: 'M12 7.5v5.3M12 16.3v.1' }));
    }

    function Favicon({ url, title }) {
      const source = faviconSource(url);
      const [failed, setFailed] = useState(!source);
      if (failed || !source) {
        return h('span', { className: 'wb-favicon wb-favicon-fallback', 'aria-hidden': true }, firstGlyph(title));
      }
      return h('img', {
        className: 'wb-favicon wb-favicon-img',
        src: source,
        alt: '',
        loading: 'lazy',
        referrerPolicy: 'no-referrer',
        draggable: false,
        onError: () => setFailed(true),
      });
    }

    function BookmarksPanel({ t, openInBuiltInBrowser, openFeedback }) {
      const [initial] = useState(readStoredBookmarks);
      const [bookmarks, setBookmarks] = useState(initial.items);
      const [storageIssue, setStorageIssue] = useState(initial.issue);
      const [saveFailed, setSaveFailed] = useState(false);
      const [openError, setOpenError] = useState(() => {
        if (openFeedback && openFeedback.openError) {
          openFeedback.openError = false;
          return true;
        }
        return false;
      });
      const [search, setSearch] = useState('');
      const [initialDraft] = useState(() => {
        const draft = readStoredDraft();
        if (draft && initial.items.some((bookmark) => bookmark.id === draft.bookmarkId)) return draft;
        if (draft) clearStoredDraft();
        return null;
      });
      const [editingId, setEditingId] = useState(initialDraft ? initialDraft.bookmarkId : null);
      const [titleInput, setTitleInput] = useState(initialDraft ? initialDraft.title : '');
      const [urlInput, setUrlInput] = useState(initialDraft ? initialDraft.url : '');
      const [formError, setFormError] = useState('');
      const [deletingId, setDeletingId] = useState(null);
      const [notice, setNotice] = useState(null);

      const pageRef = useRef(null);
      const titleInputRef = useRef(null);
      const urlInputRef = useRef(null);
      const searchRef = useRef(null);
      const cancelDeleteRef = useRef(null);
      const deleteTriggerRef = useRef(null);
      const editButtonRefs = useRef(new Map());
      const noticeRef = useRef(null);
      const openingRef = useRef(false);

      const editing = editingId === null ? null : bookmarks.find((bookmark) => bookmark.id === editingId) || null;
      const draftDirty = editing !== null && (titleInput !== editing.title || urlInput !== editing.url);
      const query = search.trim();
      const filtered = useMemo(() => {
        if (!query) return bookmarks;
        const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
        return bookmarks.filter((bookmark) => {
          const haystack = (bookmark.title + ' ' + bookmark.url).toLowerCase();
          return terms.every((term) => haystack.includes(term));
        });
      }, [bookmarks, query]);
      const hasBookmarks = bookmarks.length > 0;
      const countLabel = query && hasBookmarks
        ? t('list.filtered', { shown: filtered.length, total: bookmarks.length })
        : t(bookmarks.length === 1 ? 'list.count.one' : 'list.count.other', { count: bookmarks.length });

      useEffect(() => {
        if (!notice) return undefined;
        const timer = window.setTimeout(() => {
          if (noticeRef.current && noticeRef.current.contains(document.activeElement)) return;
          setNotice(null);
        }, 4200);
        return () => window.clearTimeout(timer);
      }, [notice]);

      useEffect(() => {
        if (!initialDraft) return undefined;
        const frame = window.requestAnimationFrame(() => {
          titleInputRef.current?.focus();
          titleInputRef.current?.select();
        });
        return () => window.cancelAnimationFrame(frame);
      }, [initialDraft]);

      useEffect(() => {
        if (deletingId === null) return undefined;
        const frame = window.requestAnimationFrame(() => cancelDeleteRef.current?.focus());
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.defaultPrevented) return;
          if (event.nativeEvent && event.nativeEvent.isComposing) return;
          event.preventDefault();
          setDeletingId(null);
          window.requestAnimationFrame(() => deleteTriggerRef.current?.focus());
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
          window.cancelAnimationFrame(frame);
          window.removeEventListener('keydown', onKeyDown);
        };
      }, [deletingId]);

      const commit = useCallback((nextItems) => {
        setBookmarks(nextItems);
        const saved = writeStoredBookmarks(nextItems);
        setSaveFailed(!saved);
        if (saved) setStorageIssue(null);
        return saved;
      }, []);

      const resetForm = useCallback(() => {
        clearStoredDraft();
        setEditingId(null);
        setTitleInput('');
        setUrlInput('');
        setFormError('');
      }, []);

      useEffect(() => {
        if (editingId === null || !draftDirty) {
          clearStoredDraft();
          return;
        }
        writeStoredDraft({ bookmarkId: editingId, title: titleInput, url: urlInput });
      }, [draftDirty, editingId, titleInput, urlInput]);

      useEffect(() => {
        const onStorage = (event) => {
          if (event.key !== null && event.key !== STORAGE_KEY) return;
          const stored = readStoredBookmarks();
          setBookmarks(stored.items);
          setStorageIssue(stored.issue);
          setSaveFailed(false);
          if (editingId !== null && !stored.items.some((bookmark) => bookmark.id === editingId)) {
            resetForm();
            window.requestAnimationFrame(() => {
              if (searchRef.current) searchRef.current.focus();
              else urlInputRef.current?.focus();
            });
          }
          if (deletingId !== null && !stored.items.some((bookmark) => bookmark.id === deletingId)) {
            setDeletingId(null);
            window.requestAnimationFrame(() => {
              if (searchRef.current) searchRef.current.focus();
              else urlInputRef.current?.focus();
            });
          }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
      }, [deletingId, editingId, resetForm]);

      const focusUrlField = useCallback(() => {
        if (pageRef.current) {
          pageRef.current.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
        window.requestAnimationFrame(() => urlInputRef.current?.focus());
      }, []);

      const readLatestItems = () => {
        if (saveFailed) return bookmarks;
        const stored = readStoredBookmarks();
        if (stored.issue === 'unavailable' || stored.issue === 'invalid') return bookmarks;
        if (stored.issue) setStorageIssue(stored.issue);
        return stored.items;
      };

      const beginEdit = (bookmark) => {
        if (editingId === bookmark.id) {
          titleInputRef.current?.focus();
          titleInputRef.current?.select();
          return;
        }
        if (draftDirty) {
          if (typeof window.confirm === 'function' && !window.confirm(t('discard.confirm'))) return;
          clearStoredDraft();
        }
        setEditingId(bookmark.id);
        setTitleInput(bookmark.title);
        setUrlInput(bookmark.url);
        setFormError('');
        setNotice(null);
        setDeletingId(null);
        window.requestAnimationFrame(() => {
          if (pageRef.current) {
            pageRef.current.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          }
          titleInputRef.current?.focus({ preventScroll: true });
          titleInputRef.current?.select();
        });
      };

      const focusAfterEdit = (bookmarkId) => {
        window.requestAnimationFrame(() => {
          const target = editButtonRefs.current.get(bookmarkId);
          if (target) target.focus();
          else if (searchRef.current) searchRef.current.focus();
          else urlInputRef.current?.focus();
        });
      };

      const cancelEdit = () => {
        const previousId = editingId;
        resetForm();
        if (previousId !== null) focusAfterEdit(previousId);
      };

      const handleSubmit = (event) => {
        event.preventDefault();
        setOpenError(false);
        const normalized = normalizeWebAddress(urlInput);
        if (!normalized.value) {
          setFormError(normalized.error);
          urlInputRef.current?.focus();
          return;
        }
        const latestItems = readLatestItems();
        const duplicate = latestItems.some((bookmark) => bookmark.id !== editingId && bookmark.url === normalized.value);
        if (duplicate) {
          setFormError('duplicate');
          urlInputRef.current?.focus();
          urlInputRef.current?.select();
          return;
        }
        const title = cleanTitle(titleInput) || normalized.host;

        if (editingId !== null) {
          const previous = latestItems.find((bookmark) => bookmark.id === editingId);
          if (!previous) {
            setBookmarks(latestItems);
            resetForm();
            return;
          }
          const saved = commit(latestItems.map((bookmark) => (
            bookmark.id === editingId ? { ...bookmark, title, url: normalized.value } : bookmark
          )));
          setNotice(saved ? { kind: 'updated', title } : null);
          resetForm();
          focusAfterEdit(editingId);
          return;
        }

        const bookmark = { id: createBookmarkId(), title, url: normalized.value, createdAt: Date.now() };
        const saved = commit([bookmark, ...latestItems]);
        setNotice(saved ? { kind: 'added', title } : null);
        resetForm();
        setSearch('');
        window.requestAnimationFrame(() => urlInputRef.current?.focus());
      };

      const handleFormKeyDown = (event) => {
        if (event.key !== 'Escape' || editingId === null || event.defaultPrevented) return;
        if (event.nativeEvent && event.nativeEvent.isComposing) return;
        event.preventDefault();
        cancelEdit();
      };

      const beginDelete = (bookmark, trigger) => {
        deleteTriggerRef.current = trigger;
        setDeletingId(bookmark.id);
        setNotice(null);
        if (editingId === bookmark.id) resetForm();
      };

      const cancelDelete = () => {
        setDeletingId(null);
        window.requestAnimationFrame(() => deleteTriggerRef.current?.focus());
      };

      const confirmDelete = (bookmark) => {
        const latestItems = readLatestItems();
        const removed = latestItems.find((item) => item.id === bookmark.id) || bookmark;
        const nextItems = latestItems.filter((item) => item.id !== bookmark.id);
        const saved = commit(nextItems);
        setDeletingId(null);
        deleteTriggerRef.current = null;
        if (editingId === bookmark.id) resetForm();
        setNotice(saved ? { kind: 'deleted', title: removed.title } : null);
        window.requestAnimationFrame(() => {
          if (nextItems.length > 0) searchRef.current?.focus();
          else urlInputRef.current?.focus();
        });
      };

      const dismissNotice = () => {
        setNotice(null);
        window.requestAnimationFrame(() => {
          if (searchRef.current) searchRef.current.focus();
          else urlInputRef.current?.focus();
        });
      };

      const handleBookmarkOpen = (event, bookmark) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (typeof openInBuiltInBrowser !== 'function') return;
        event.preventDefault();
        if (openingRef.current) return;
        if (draftDirty) {
          if (typeof window.confirm === 'function' && !window.confirm(t('discard.confirm'))) return;
          clearStoredDraft();
        }
        openingRef.current = true;
        setOpenError(false);
        Promise.resolve(openInBuiltInBrowser(bookmark.url)).then((result) => {
          openingRef.current = false;
          if (!result || !result.ok) setOpenError(true);
        }, () => {
          openingRef.current = false;
          setOpenError(true);
        });
      };

      const clearSearch = () => {
        setSearch('');
        window.requestAnimationFrame(() => searchRef.current?.focus());
      };

      const handleSearchKeyDown = (event) => {
        if (event.key !== 'Escape' || !search || event.defaultPrevented) return;
        event.preventDefault();
        setSearch('');
      };

      const formTitleIcon = editing ? h(PencilIcon, { size: 15 }) : h(PlusIcon, { size: 16 });
      const showEmpty = !hasBookmarks;
      const showNoResults = hasBookmarks && filtered.length === 0;
      const storageErrorKey = saveFailed
        ? 'storage.save.error'
        : storageIssue === 'unavailable'
          ? 'storage.unavailable.error'
          : storageIssue
            ? 'storage.read.error'
            : null;

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('section', { className: 'wb-page', ref: pageRef, 'aria-labelledby': 'wb-title' },
          h('div', { className: 'wb-shell' },
            h('header', { className: 'wb-head' },
              h('h1', { className: 'wb-title', id: 'wb-title' }, t('page.title')),
              h('p', { className: 'wb-subtitle', id: 'wb-subtitle' }, t('page.subtitle'))),
            storageErrorKey
              ? h('div', { className: 'wb-banner', role: 'alert' },
                  h(AlertIcon),
                  h('span', null, t(storageErrorKey)))
              : null,
            openError
              ? h('div', { className: 'wb-banner', role: 'alert' },
                  h(AlertIcon),
                  h('span', null, t('open.error')))
              : null,
            h('form', {
              className: 'wb-form',
              'data-editing': editing ? 'true' : 'false',
              onSubmit: handleSubmit,
              onKeyDown: handleFormKeyDown,
              noValidate: true,
              'aria-label': editing ? t('form.editLabel') : t('form.addLabel'),
            },
              h('div', { className: 'wb-form-head' },
                h('span', { className: 'wb-form-badge', 'aria-hidden': true }, formTitleIcon),
                h('h2', { className: 'wb-form-title', id: 'wb-form-title' }, editing ? t('form.heading.edit') : t('form.heading.add')),
                editing
                  ? h('span', { className: 'wb-form-editing', title: editing.title }, t('form.editing', { title: editing.title }))
                  : null),
              h('div', { className: 'wb-fields' },
                h('label', { className: 'wb-field' },
                  h('span', { className: 'wb-label' }, t('field.title')),
                  h('input', {
                    id: 'wb-title-input',
                    ref: titleInputRef,
                    className: 'wb-input',
                    type: 'text',
                    value: titleInput,
                    onChange: (event) => setTitleInput(event.target.value),
                    placeholder: t('field.titlePlaceholder'),
                    maxLength: MAX_TITLE,
                    autoComplete: 'off',
                    spellCheck: false,
                  })),
                h('label', { className: 'wb-field' },
                  h('span', { className: 'wb-label' }, t('field.url')),
                  h('input', {
                    id: 'wb-url-input',
                    ref: urlInputRef,
                    className: 'wb-input',
                    type: 'text',
                    inputMode: 'url',
                    value: urlInput,
                    onChange: (event) => {
                      setUrlInput(event.target.value);
                      if (formError) setFormError('');
                    },
                    placeholder: t('field.urlPlaceholder'),
                    maxLength: MAX_URL,
                    autoComplete: 'off',
                    autoCapitalize: 'none',
                    autoCorrect: 'off',
                    spellCheck: false,
                    autoFocus: editingId === null,
                    'aria-invalid': formError ? 'true' : undefined,
                    'aria-describedby': formError ? 'wb-form-error' : 'wb-subtitle',
                  })),
                h('div', { className: 'wb-form-actions' },
                  editing
                    ? h('button', {
                        type: 'button',
                        className: 'wb-btn wb-btn-secondary',
                        onClick: cancelEdit,
                      }, t('action.cancel'))
                    : null,
                  h('button', {
                    type: 'submit',
                    className: 'wb-btn wb-btn-primary',
                  }, editing ? t('action.save') : t('action.add')))),
              formError
                ? h('div', { className: 'wb-form-error', id: 'wb-form-error', role: 'alert' },
                    h(AlertIcon),
                    h('span', null, t('error.url.' + formError)))
                : null),
            notice
              ? h('div', { className: 'wb-notice', role: 'status', ref: noticeRef },
                  h('span', { className: 'wb-notice-icon' }, h(CheckIcon)),
                  h('span', { className: 'wb-notice-text' }, t('notice.' + notice.kind, { title: notice.title })),
                  h('button', {
                    type: 'button',
                    className: 'wb-iconbtn wb-notice-close',
                    'aria-label': t('notice.dismiss'),
                    title: t('notice.dismiss'),
                    onClick: dismissNotice,
                  }, h(CloseIcon)))
              : null,
            h('div', { className: 'wb-list-head' },
              h('div', { className: 'wb-list-heading' },
                h('h2', { className: 'wb-list-title' }, t('list.heading')),
                h('span', { className: 'wb-count', 'aria-live': 'polite' }, countLabel)),
              hasBookmarks
                ? h('div', { className: 'wb-search', role: 'search' },
                    h(SearchIcon),
                    h('input', {
                      id: 'wb-search-input',
                      ref: searchRef,
                      type: 'search',
                      value: search,
                      onChange: (event) => setSearch(event.target.value),
                      onKeyDown: handleSearchKeyDown,
                      placeholder: t('search.placeholder'),
                      'aria-label': t('search.label'),
                      autoComplete: 'off',
                      spellCheck: false,
                    }),
                    search
                      ? h('button', {
                          type: 'button',
                          className: 'wb-search-clear',
                          'aria-label': t('search.clear'),
                          title: t('search.clear'),
                          onClick: clearSearch,
                        }, h(CloseIcon))
                      : null)
                : null),
            showEmpty
              ? h('div', { className: 'wb-empty' },
                  h('span', { className: 'wb-empty-mark', 'aria-hidden': true }, h(BrowserIcon, { size: 24 })),
                  h('p', { className: 'wb-empty-title' }, t('empty.title')),
                  h('p', { className: 'wb-empty-body' }, t('empty.body')),
                  h('button', {
                    type: 'button',
                    className: 'wb-btn wb-btn-secondary wb-empty-action',
                    onClick: focusUrlField,
                  }, h(PlusIcon), t('empty.action')))
              : null,
            showNoResults
              ? h('div', { className: 'wb-empty wb-empty-search' },
                  h('span', { className: 'wb-empty-mark', 'aria-hidden': true }, h(SearchIcon, { size: 22 })),
                  h('p', { className: 'wb-empty-title' }, t('search.noResults', { query })),
                  h('p', { className: 'wb-empty-body' }, t('search.noResultsHint')),
                  h('button', {
                    type: 'button',
                    className: 'wb-btn wb-btn-secondary wb-empty-action',
                    onClick: clearSearch,
                  }, t('search.clear')))
              : null,
            !showEmpty && !showNoResults
              ? h('ul', { className: 'wb-grid', 'aria-label': t('list.heading') },
                  filtered.map((bookmark) => {
                    const isEditing = editingId === bookmark.id;
                    const isDeleting = deletingId === bookmark.id;
                    return h('li', { key: bookmark.id, className: 'wb-grid-item' },
                      h('article', {
                        className: 'wb-card',
                        'data-editing': isEditing ? 'true' : 'false',
                      },
                        h('div', { className: 'wb-card-main' },
                          h('a', {
                            className: 'wb-card-link',
                            href: bookmark.url,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            'aria-label': t('card.open', { title: bookmark.title }),
                            title: t('card.open', { title: bookmark.title }) + '\n' + bookmark.url,
                            onClick: (event) => handleBookmarkOpen(event, bookmark),
                          },
                            h(Favicon, { key: bookmark.url + '|' + bookmark.title, url: bookmark.url, title: bookmark.title }),
                            h('span', { className: 'wb-card-copy' },
                              h('span', { className: 'wb-card-title' }, bookmark.title),
                              h('span', { className: 'wb-card-url' }, displayAddress(bookmark.url))),
                            h('span', { className: 'wb-card-arrow', 'aria-hidden': true }, h(BuiltInBrowserIcon))),
                          h('div', { className: 'wb-card-actions' },
                            h('button', {
                              type: 'button',
                              className: 'wb-iconbtn',
                              ref: (node) => {
                                if (node) editButtonRefs.current.set(bookmark.id, node);
                                else editButtonRefs.current.delete(bookmark.id);
                              },
                              'aria-label': t('card.edit', { title: bookmark.title }),
                              title: t('card.edit', { title: bookmark.title }),
                              onClick: () => beginEdit(bookmark),
                            }, h(PencilIcon)),
                            h('button', {
                              type: 'button',
                              className: 'wb-iconbtn wb-iconbtn-danger',
                              'aria-label': t('card.delete', { title: bookmark.title }),
                              title: t('card.delete', { title: bookmark.title }),
                              onClick: (event) => beginDelete(bookmark, event.currentTarget),
                            }, h(TrashIcon)))),
                        isDeleting
                          ? h('div', { className: 'wb-confirm', role: 'group', 'aria-label': t('delete.promptTitle', { title: bookmark.title }) },
                              h('div', { className: 'wb-confirm-text' },
                                h('span', { className: 'wb-confirm-question' }, t('delete.promptTitle', { title: bookmark.title })),
                                h('span', { className: 'wb-confirm-hint' }, t('delete.hint'))),
                              h('div', { className: 'wb-confirm-actions' },
                                h('button', {
                                  type: 'button',
                                  className: 'wb-btn wb-btn-secondary wb-btn-small',
                                  ref: cancelDeleteRef,
                                  onClick: cancelDelete,
                                }, t('delete.cancel')),
                                h('button', {
                                  type: 'button',
                                  className: 'wb-btn wb-btn-danger wb-btn-small',
                                  onClick: () => confirmDelete(bookmark),
                                }, t('delete.confirm'))))
                          : null));
                  }))
              : null)));
    }

    return {
      inject: ['slots', 'locale', 'layout', 'sidebarRight', 'sidebarRightTabs'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'web-bookmarks: dictionaries');
        const t = ctx.locale.bind(NS);
        const openFeedback = { openError: false };
        const openInBuiltInBrowser = createBuiltInBrowserOpener(ctx, openFeedback);
        const BoundBookmarksPanel = (props) => h(BookmarksPanel, {
          ...props,
          openInBuiltInBrowser,
          openFeedback,
        });
        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
        }, BoundBookmarksPanel));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 30,
          locale: NS,
          label: () => t('panel.label'),
        }, BrowserIcon));
      },
    };
  },
});
