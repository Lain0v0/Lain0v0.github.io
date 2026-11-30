export type AboutEditorIslandProps = {
  /** 共用同一个固定页编辑器：about（带专属指令）或 timeline（纯 Markdown）。 */
  collection?: 'about' | 'timeline';
  endpoint: string;
  exportEndpoint: string;
  previewEndpoint: string;
  returnHref: string;
  entryId: string;
  revision: string;
  initialBody: string;
};
