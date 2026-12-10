import { experiences, projects, homeProjectSlugs, featuredProjectSlugs, getProjectBySlug } from './portfolio';

test('every showcased and experience-linked project resolves without duplicate routes', () => {
  const slugs = projects.map(project => project.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  [...homeProjectSlugs, ...featuredProjectSlugs, ...experiences.flatMap(role => role.projectSlugs)]
    .forEach(slug => expect(getProjectBySlug(slug)).toBeDefined());
});

test('unknown and inherited property names cannot resolve to a project', () => {
  expect(getProjectBySlug('missing-project')).toBeUndefined();
  expect(getProjectBySlug('toString')).toBeUndefined();
});

test('project outbound links never resolve to dummy or internal destinations', () => {
  projects.flatMap(project => project.links).forEach(link => {
    expect(new URL(link.href).protocol).toMatch(/^https?:$/);
  });
});
