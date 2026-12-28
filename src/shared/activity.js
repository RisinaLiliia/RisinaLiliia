// Both searches cover the same 365 UTC calendar days, including today.
export function activityQueries(username, now = new Date()) {
  const start = new Date(now);
  start.setUTCDate(start.getUTCDate() - 364);
  const range = start.toISOString().slice(0, 10) + ".." + now.toISOString().slice(0, 10);
  const author = `author:${username} is:public`;
  return {
    commits: `${author} author-date:${range}`,
    pullRequests: `${author} is:pr created:${range}`,
  };
}

export function completeCount(result) {
  if (result?.incomplete_results !== false ||
      !Number.isSafeInteger(result.total_count) || result.total_count < 0) {
    throw new Error("Incomplete GitHub search result");
  }
  return result.total_count;
}
