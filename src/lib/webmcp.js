// WebMCP: tools that in-browser AI agents can call on this page
// (https://webmachinelearning.github.io/webmcp/). Skipped in browsers without
// navigator.modelContext. None of them send anything: the enquiry tool only
// prepares an email for the visitor to review and send themselves.
import { brand, projects, services } from '../data/site'
import { composeEmail, gmailUrl } from './email'

const text = (value) => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })

const tools = [
  {
    name: 'list_services',
    description: `List the services ${brand.name} (${brand.founder}) offers, with what each one covers.`,
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => text(services.map(({ title, items }) => ({ title, covers: items }))),
  },
  {
    name: 'list_projects',
    description: `List ${brand.name}'s portfolio projects: title, category, description, technologies, features and live link if any.`,
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () =>
      text(
        projects.map(({ title, category, description, tech, features, liveUrl }) => ({
          title,
          category,
          description,
          technologies: tech,
          features,
          ...(liveUrl && { liveUrl }),
        })),
      ),
  },
  {
    name: 'draft_project_enquiry',
    description: `Prepare a project enquiry email to ${brand.name} (${brand.email}). Returns the subject, body and a Gmail compose link for the visitor to review and send; nothing is sent automatically.`,
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: "The visitor's name" },
        email: { type: 'string', description: "The visitor's email address, for the reply" },
        subject: { type: 'string', description: 'What the project is about, in a few words' },
        message: { type: 'string', description: 'The project, goals and timeline' },
      },
      required: ['subject', 'message'],
    },
    execute: async ({ name = '', email = '', subject = '', message = '' } = {}) => {
      const draft = composeEmail({ name, email, subject, message })
      return text({ to: brand.email, ...draft, composeUrl: gmailUrl(draft), mailto: `mailto:${brand.email}?${new URLSearchParams(draft).toString().replace(/\+/g, '%20')}` })
    },
  },
]

export function registerWebMcpTools() {
  const mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined
  if (!mc?.registerTool) return
  for (const tool of tools) {
    try {
      mc.registerTool(tool)
    } catch (err) {
      console.warn(`WebMCP: could not register ${tool.name}`, err)
    }
  }
}
