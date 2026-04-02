export const extractMetadata = (description = '') => {
  const lines = description.split('\n').map((line) => line.trim()).filter(Boolean);
  const metadata = {
    summary: [],
    category: 'General',
    eligibility: 'Open to all',
  };

  lines.forEach((line) => {
    if (line.toLowerCase().startsWith('category:')) {
      metadata.category = line.split(':').slice(1).join(':').trim() || metadata.category;
      return;
    }

    if (line.toLowerCase().startsWith('eligibility:')) {
      metadata.eligibility = line.split(':').slice(1).join(':').trim() || metadata.eligibility;
      return;
    }

    metadata.summary.push(line);
  });

  return {
    category: metadata.category,
    eligibility: metadata.eligibility,
    summary: metadata.summary.join(' ') || 'No description provided.',
  };
};

export const buildEventDescription = ({ description, category, eligibility }) =>
  [description?.trim(), `Category: ${category || 'General'}`, `Eligibility: ${eligibility || 'Open to all'}`]
    .filter(Boolean)
    .join('\n');
