interface BlogCopy {
    rss: string;
    toc: string;
    fallbackSummary: (title: string) => string;
}

const copy: Record<'zh' | 'zh-TW' | 'en', BlogCopy> = {
    zh: {
        rss: '订阅RSS',
        toc: '本页目录',
        fallbackSummary: (title) => `这是一篇关于"${title}"的文章。点击阅读更多了解详细内容。`,
    },
    'zh-TW': {
        rss: '訂閱RSS',
        toc: '本頁目錄',
        fallbackSummary: (title) => `這是一篇關於「${title}」的文章。點擊閱讀更多以瞭解詳細內容。`,
    },
    en: {
        rss: 'Subscribe to RSS',
        toc: 'ON THIS PAGE',
        fallbackSummary: (title) => `An article about "${title}". Open it to read the full post.`,
    },
};

export function getBlogCopy(lang?: string): BlogCopy {
    const normalized = lang?.toLowerCase().replace(/_/g, '-') || '';

    if (/^zh-(tw|hk|mo|hant)(-|$)/.test(normalized)) {
        return copy['zh-TW'];
    }

    return copy[normalized.startsWith('zh') ? 'zh' : 'en'];
}
