export interface FileListEntry {
    path: string;
}

function escapeCsvValue(value: string): string {
    if (/[",\r\n]/.test(value)) {
        return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
}

export function buildFileListCsv(files: readonly FileListEntry[]): string {
    const lines = [
        'file_path',
        ...files.map((file) => escapeCsvValue(file.path))
    ];
    return `${lines.join('\n')}\n`;
}
