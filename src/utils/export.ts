/**
 * Export Utilities
 * Export form responses to CSV, JSON, PDF
 */

import RNFS from 'react-native-fs';
import {Response, FieldValue, Form, FormField} from '@db';
import {format} from 'date-fns';

export class ExportService {
  static async exportToCSV(
    form: Form,
    responses: Response[],
    fields: FormField[],
    allValues: Record<string, FieldValue[]>,
  ): Promise<string> {
    // Create CSV header
    const headers = ['Response ID', 'Submitted At', ...fields.map(f => f.label)];
    let csv = headers.join(',') + '\n';

    // Add rows
    for (const response of responses) {
      const values = allValues[response.id] || [];
      const row = [
        response.id,
        format(new Date(response.submittedAt), 'yyyy-MM-dd HH:mm:ss'),
        ...fields.map(field => {
          const value = values.find(v => v.fieldId === field.id);
          return value ? `"${value.value}"` : '';
        }),
      ];
      csv += row.join(',') + '\n';
    }

    // Save file
    const fileName = `${form.title.replace(/\s+/g, '_')}_${Date.now()}.csv`;
    const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;
    await RNFS.writeFile(path, csv, 'utf8');

    return path;
  }

  static async exportToJSON(
    form: Form,
    responses: Response[],
    fields: FormField[],
    allValues: Record<string, FieldValue[]>,
  ): Promise<string> {
    const data = {
      form: {
        id: form.id,
        title: form.title,
        description: form.description,
        createdAt: form.createdAt,
      },
      fields: fields.map(f => ({
        id: f.id,
        type: f.type,
        label: f.label,
        isRequired: f.isRequired,
      })),
      responses: responses.map(r => ({
        id: r.id,
        submittedAt: r.submittedAt,
        values: (allValues[r.id] || []).map(v => ({
          fieldId: v.fieldId,
          value: v.value,
        })),
      })),
    };

    const fileName = `${form.title.replace(/\s+/g, '_')}_${Date.now()}.json`;
    const path = `${RNFS.DocumentDirectoryPath}/${fileName}`;
    await RNFS.writeFile(path, JSON.stringify(data, null, 2), 'utf8');

    return path;
  }

  static async exportToPDF(
    form: Form,
    responses: Response[],
  ): Promise<string> {
    // PDF export would require additional library
    // Placeholder for react-native-pdf or similar
    throw new Error('PDF export not yet implemented - requires additional setup');
  }
}
