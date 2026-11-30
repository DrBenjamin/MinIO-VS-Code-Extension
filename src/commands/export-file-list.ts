import * as vscode from 'vscode';
import * as Minio from 'minio';
import { MinioClientFactory } from '../services/minio-client-factory.service';
import { extractBucketAndObject } from '../utils/path-utils';
import { buildFileListCsv } from '../utils/file-list-csv';

interface ExportTarget {
    bucket: string;
    prefix: string;
    label: string;
}

function getExportTarget(node?: any): ExportTarget | undefined {
    if (!node) {
        return undefined;
    }

    if (typeof node === 'string') {
        return { bucket: node, prefix: '', label: node };
    }

    if (node.resource instanceof vscode.Uri) {
        const { bucket, object } = extractBucketAndObject(node.resource);
        if (bucket) {
            if (node.isBucket) {
                return { bucket, prefix: '', label: node.label || bucket };
            }
            if (node.isDirectory) {
                const prefix = object && !object.endsWith('/') ? `${object}/` : (object || '');
                return { bucket, prefix, label: node.label || object || bucket };
            }
            return undefined;
        }
    }

    const bucket = node.bucketName || node.name || node.label;
    if (typeof bucket === 'string' && bucket.length > 0) {
        return { bucket, prefix: '', label: bucket };
    }

    return undefined;
}

async function listFiles(bucket: string, prefix: string): Promise<string[]> {
    const client = MinioClientFactory.minioClient;
    const objectsStream = client.listObjectsV2(bucket, prefix, true);
    const files: string[] = [];

    await new Promise<void>((resolve, reject) => {
        objectsStream.on('data', (object: Minio.BucketItem) => {
            if (object.name && !object.name.endsWith('/') && (!prefix || object.name.startsWith(prefix))) {
                files.push(object.name);
            }
        });
        objectsStream.on('end', resolve);
        objectsStream.on('error', reject);
    });

    return Array.from(new Set(files)).sort((a, b) => a.localeCompare(b));
}

export async function exportFileList(node?: any): Promise<void> {
    const target = getExportTarget(node);
    if (!target) {
        vscode.window.showErrorMessage('No bucket or folder selected for export.');
        return;
    }

    try {
        const files = await vscode.window.withProgress({
            title: `Listing files in "${target.prefix || target.bucket}"...`,
            location: vscode.ProgressLocation.Notification,
            cancellable: false
        }, () => listFiles(target.bucket, target.prefix));

        const safeName = target.label.replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '') || target.bucket;
        const defaultName = target.prefix ? `${safeName}-file-list.csv` : `${target.bucket}-file-list.csv`;
        const saveUri = await vscode.window.showSaveDialog({
            defaultUri: vscode.Uri.file(defaultName),
            filters: {
                'CSV Files': ['csv'],
                'All Files': ['*']
            },
            saveLabel: 'Export file list'
        });

        if (!saveUri) {
            return;
        }

        const csvContent = buildFileListCsv(files.map((path) => ({ path })));
        await vscode.workspace.fs.writeFile(saveUri, Buffer.from(csvContent, 'utf8'));
        vscode.window.showInformationMessage(`Exported ${files.length} file(s) to ${saveUri.fsPath}`);
    } catch (error) {
        const detail = error instanceof Error ? error.message : JSON.stringify(error);
        vscode.window.showErrorMessage('Failed to export file list.', { detail } as vscode.MessageOptions);
    }
}
