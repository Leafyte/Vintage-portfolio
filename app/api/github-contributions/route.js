import { NextResponse } from 'next/server';

const GITHUB_GRAPHQL = 'https://api.github.com/graphql';

const QUERY = `
  query($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

export async function GET() {
  const token    = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME ?? 'leafyte';

  if (!token) {
    return NextResponse.json({ error: 'No GitHub token configured' }, { status: 500 });
  }

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      // Revalidate every 6 hours
      next: { revalidate: 21600 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'GitHub API error' }, { status: res.status });
    }

    const { data, errors } = await res.json();

    if (errors?.length) {
      return NextResponse.json({ error: errors[0].message }, { status: 400 });
    }

    const calendar = data.user.contributionsCollection.contributionCalendar;

    // Flatten weeks → days array, most-recent last
    const days = calendar.weeks.flatMap((w) =>
      w.contributionDays.map((d) => ({
        date:  d.date,
        count: d.contributionCount,
      }))
    );

    return NextResponse.json({
      total: calendar.totalContributions,
      days,
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
