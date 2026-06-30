export const FirestoreCollections = {
  Users: {
    COLLECTION_NAME: 'users',
    Fields: {
      UID: 'uid',
      FULL_NAME: 'fullName',
      EMAIL: 'email',
      PHOTO_URL: 'photoUrl',
      CREATED_AT: 'createdAt',
      SUBSCRIBED_AT: 'subscribedAt',
    },
  },
  Summaries: {
    COLLECTION_NAME: 'summaries',
    Fields: {
      SLUG: 'slug',
      TITLE: 'title',
      AUTHOR: 'author',
      SYNOPSIS: 'synopsis',
      CATEGORIES: 'categories',
      IS_VISIBLE: 'isVisible',
      COVER_IMAGE_URL: 'coverImageUrl',
      PLAYING_LENGTH: 'playingLength',
      PURCHASE_BOOK_URL: 'purchaseBookUrl',
      KEY_LEARNINGS: 'keyLearnings',
      TEASER_VIDEO_URL: 'teaserVideoUrl',
    },
  },
  Categories: {
    COLLECTION_NAME: 'categories',
    Fields: {
      NAME: 'name',
      SLUG: 'slug',
    },
  },
  Favorites: {
    COLLECTION_NAME: 'favorites',
    Fields: {
      UID: 'uid',
      TITLE: 'title',
      AUTHOR: 'author',
      COVER_URL: 'coverUrl',
      USER_ID: 'userId',
      SUMMARY_ID: 'summaryId',
      PLAYING_LENGTH: 'playingLength',
    },
  },
  WeeklySummary: {
    COLLECTION_NAME: 'weeklySummary',
    Fields: {
      SLUG: 'slug',
    },
  },
  AIPrompts: {
    COLLECTION_NAME: 'prompts',
    Fields: {
      PROMPTS: 'prompts',
      ID: 'id',
      TITLE: 'title',
      DESCRIPTION: 'promptDescription',
    },
  },
  RichInsights: {
    COLLECTION_NAME: 'richInsights',
    Fields: {
      SUMMARY_ID: 'summaryId',
      INSIGHTS: 'insights',
      NUMBER: 'number',
      TITLE: 'title',
      DESCRIPTION: 'description',
      ILLUSTRATION_URL: 'illustrationUrl',
      VIDEO_URL: 'videoUrl',
      KEY_TAKEAWAYS: 'keyTakeaways',
    },
  },
} as const;
