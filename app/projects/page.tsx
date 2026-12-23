import { redirect } from 'next/navigation';

// Keep the legacy /projects URL working while the live GitHub catalogue
// is maintained in one place on /more-projects.
export default function ProjectsPage() {
  redirect('/more-projects');
}
