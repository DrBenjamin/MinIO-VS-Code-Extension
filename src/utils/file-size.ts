export function formatFileSize(size: number): string {
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
    let formattedSize = size;
    let unitIndex = 0;

    while (formattedSize >= 1024 && unitIndex < units.length - 1) {
        formattedSize /= 1024;
        unitIndex += 1;
    }

    const precision = unitIndex === 0 ? 0 : 1;
    return `${formattedSize.toFixed(precision)} ${units[unitIndex]}`;
}
