# Changelog

All notable changes to the "MinIO VS Code" extension will be documented in this file.

## [3.3.6]

- Added file list export on bucket or folder level

## [3.3.5]

- Added file size in the explorer view

## [3.3.4]

- Added bucket removal feature to delete buckets from the MinIO server
- Added folder removal feature to delete folders from the MinIO buckets

## [3.3.3]

- Added bucket export feature to export all bucket names to a csv file

## [2.3.2]

- Fixed an issue where download file names were not properly resolved

## [2.3.1]

- Removed default download directory option to avoid confusion

## [2.3.0]

- Added support for bucket creation
- Added support for folder creation
- Option to disable popup notifications for file uploads, downloads and copying to the clipboard

## [2.2.0]
- Fixed MinIO Explorer bucket loading failures that appeared as `Failed to list buckets: AggregateError`
- Normalized MinIO server address parsing (including malformed values like `http:/host`) to prevent invalid endpoint resolution
- Corrected the default server address to `http://127.0.0.1:9000`
- Improved error messages to show underlying connection causes for bucket/object listing failures

## [2.1.0]
- Multi-File support

## [2.0.0]
- Multi-bucket support

## [1.8.1]
- Fixed upload issue with subfolder files

## [1.8.0]
 - Added option to define subfolder - referring to [Feature Request](https://github.com/DrBenjamin/MinIO-VS-Code-Extension/issues/2)
 
## [1.7.0]
- Fixed issue with copying URL for files in subfolders

## [1.6.0]
- Added suport for subfolder files
- Added copy URL feature

## [1.4.0]
- Added support for tls connections
  
## [1.3.0]
- some cleanup

## [1.2.0]
- Minor changes

## [1.1.0]
- Fixed issue with tls connections

## [1.0.0]
- Initial release
  - view MinIO files in the activity bar
  - upload files from local file to MinIO
  - download files from MinIO
  - delete files from MinIO
