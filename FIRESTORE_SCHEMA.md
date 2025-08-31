# Firestore Schema (Pilot)
Collections & key fields:
- users: { uid, email, role, locale, tz, createdAt, deletedAt? }  # role via custom claims
- profiles: { uid, displayName, avatarUrl }
- devices: { uid, pushToken, platform, lastSeenAt }
- groups: { id, name, ownerUid, joinCode, createdAt }
- groupMembers: { id, groupId, uid, roleInGroup, joinedAt }  # unique (groupId, uid)
- surahs (catalog): { number(1..114), nameAr, nameEn, totalPages }  # seeded, read-only
- customLists: { id, uid, name, recurrence:{ daysOfWeek:[] }, active }
- customListItems: { id, listId, surahNumber, pages?, priority }
- dailyWird: { id, uid, date, windowStart, windowEnd, status: none|partial|complete, completedAt? } # unique (uid,date)
- dailyWirdItems: { id, wirdId, surahNumber, pagesTotal, pagesDone, isDone, orderIndex }
- streaks: { uid, current, longest, lastCompletedDate }
- badges: { code, nameAr, nameEn, descriptionAr, descriptionEn, criteria(json) }
- userBadges: { uid, badgeCode, achievedAt }
- notifications: { id, uid, type, payload, scheduledFor, sentAt?, status }
- supervisorNotes: { id, authorUid, studentUid, groupId?, text, createdAt }
- analyticsDaily: { uid, date, pagesDone, completed, groupId? }

Indexes: composite on (uid,date), (groupId,uid), and frequent filters.
Rules: enforce `request.auth.uid` and role claims; deny writes to `surahs`.
