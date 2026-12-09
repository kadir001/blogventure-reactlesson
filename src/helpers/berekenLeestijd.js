
function calculateReadTime(content) {
    const words = content.trim().split(/\s+/).length;

    const readTime = (words / 100) * 0.3;

    return Math.round(readTime);
}

export default calculateReadTime;
