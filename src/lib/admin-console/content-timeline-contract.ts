import type { AdminContentValidationIssue } from './content-entry-contract';

export type AdminTimelineEditorValues = Record<string, never>;

export type AdminTimelineEditorPayload = {
  collection: 'timeline';
  entryId: string;
  publicEntryId: string;
  defaultPublicSlug: string;
  revision: string;
  relativePath: string;
  writable: true;
  readonlyReason: null;
  bodyText: string;
  values: AdminTimelineEditorValues;
};

export type AdminTimelineWritePlan = {
  issues: AdminContentValidationIssue[];
  changedFields: string[];
  patches: [];
  bodyText?: string;
};

type AdminTimelinePayloadSourceState = {
  entryId: string;
  publicEntryId: string;
  defaultPublicSlug: string;
  revision: string;
  relativePath: string;
  bodyText: string;
};

type AdminTimelineWriteSourceState = {
  bodyText: string;
};

const TIMELINE_FIELD_LABELS: Readonly<Record<string, string>> = {
  body: '正文'
};

export const createAdminTimelineEditorValues = (): AdminTimelineEditorValues => ({});

export const buildAdminTimelineWritePlan = (
  state: AdminTimelineWriteSourceState,
  bodyInput?: string
): AdminTimelineWritePlan => {
  const changedFields: string[] = [];
  if (bodyInput !== undefined && bodyInput !== state.bodyText) {
    changedFields.push('body');
  }

  return {
    issues: [],
    changedFields,
    patches: [],
    ...(bodyInput !== undefined ? { bodyText: bodyInput } : {})
  };
};

export const buildAdminTimelineEditorPayload = (
  state: AdminTimelinePayloadSourceState
): AdminTimelineEditorPayload => ({
  collection: 'timeline',
  entryId: state.entryId,
  publicEntryId: state.publicEntryId,
  defaultPublicSlug: state.defaultPublicSlug,
  revision: state.revision,
  relativePath: state.relativePath,
  writable: true,
  readonlyReason: null,
  bodyText: state.bodyText,
  values: createAdminTimelineEditorValues()
});

export const getAdminTimelineWriteFieldLabel = (field: string): string =>
  TIMELINE_FIELD_LABELS[field] ?? field;

export const isAdminTimelineFrontmatterIssuePath = (_path?: string): boolean => false;
