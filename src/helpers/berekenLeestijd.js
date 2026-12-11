
function calculateReadTime(content) {
    const trimmedContent = content.trim();
    if (!trimmedContent) return 0;

    const words = trimmedContent.split(/\s+/).length;

    const readTime = (words / 100) * 0.3;

    return Math.round(readTime);
}

export default calculateReadTime;
