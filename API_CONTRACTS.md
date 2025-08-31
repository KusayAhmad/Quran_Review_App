# Cloud Functions / HTTP Contracts (RFC-7807 errors)

POST /wird/generate
- In: { date?: "YYYY-MM-DD" }
- Out: { wirdId, items:[{id,surahNumber,pagesTotal,orderIndex}] }

POST /wird/{wirdId}/complete
- In: { manual: boolean }
- Out: { status:"complete", completedAt, streak:{current,longest} }

GET /wird?date=YYYY-MM-DD
- Out: { wirdId, items:[...], status, progress }

POST /groups
- In: { name }
- Out: { id, joinCode }

POST /groups/join
- In: { code }
- Out: { groupId }

GET /groups/{id}/dashboard?from&to
- Out: { kpis:{completionPct,streaks,missedDays}, members:[...] }

POST /notifications/schedule
- In: { timeLocal, days:[0..6], quietHours:{start,end}? }
- Out: { ok:true }

GET /export/weekly-report?groupId
- Out: { url } # signed download URL
