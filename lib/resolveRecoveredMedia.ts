import recoveredMedia from './recoveredMedia.json';

const recoveredUrls = new Map(Object.entries(recoveredMedia));

export function resolveRecoveredMedia(url: string) {
	return recoveredUrls.get(url) ?? url;
}
