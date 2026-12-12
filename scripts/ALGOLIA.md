# Language index version

Every Algolia record carries `languageIndexVersion`: SHA-256 of the JSON array of `[familyId, sortedLanguageIds]` pairs, ordered lexically by family ID, covering every registry family.

Publish the matching registry language index first, then refresh Algolia records. The website falls back to Algolia facets while fingerprints are missing or mismatched. No additional index settings are required.

# Catalog previews

The optional `preview` attribute contains just the card's short sample, subset, fallback context, or recommended language ID. Keep `languageIds` as a facet even when clients stop retrieving it per hit. Refresh the primary index and confirm its sort replicas contain the new projection before deploying the website consumer.
