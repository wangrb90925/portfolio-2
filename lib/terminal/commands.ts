import { projects } from "@/constants/projects";
import { experience } from "@/constants/experience";
import { skillCategories, techStack } from "@/constants/skills";
import { siteConfig } from "@/constants/site";
import { footerNav } from "@/constants/navigation";

export type TerminalAction = "clear" | "close";

export interface TerminalContext {
  navigate: (href: string) => void;
  setTheme: (theme: string) => void;
}

export interface CommandResult {
  lines: string[];
  error?: boolean;
  action?: TerminalAction;
}

interface Command {
  description: string;
  usage?: string;
  run: (args: string[], ctx: TerminalContext) => CommandResult;
}

const routes: Record<string, string> = {
  home: "/",
  "/": "/",
  work: "/projects",
  projects: "/projects",
  archive: "/projects",
  services: "/services",
  about: "/about",
  contact: "/contact",
};

function listCommands(): string[] {
  return [
    "Available commands:",
    "",
    ...Object.entries(commands).map(
      ([name, command]) =>
        `  ${name.padEnd(12)} ${command.description}${command.usage ? `  · ${command.usage}` : ""}`,
    ),
    "",
    "Tip: Ctrl+` toggles this terminal. Esc closes it.",
  ];
}

export const commands: Record<string, Command> = {
  help: {
    description: "List available commands",
    run: () => ({ lines: listCommands() }),
  },
  whoami: {
    description: "Print name and role",
    run: () => ({
      lines: [
        siteConfig.fullName,
        siteConfig.tagline,
        siteConfig.location,
      ],
    }),
  },
  about: {
    description: "Short bio",
    run: () => ({
      lines: [
        siteConfig.hero.subheadline,
        "",
        "Type `open about` for the full bio.",
      ],
    }),
  },
  projects: {
    description: "List selected work",
    run: () => ({
      lines: [
        ...projects.map(
          (project, index) =>
            `${String(index + 1).padStart(2, "0")}  ${project.title.padEnd(28)} ${project.category}`,
        ),
        "",
        "Type `open projects` to view case studies.",
      ],
    }),
  },
  skills: {
    description: "Show the core stack",
    run: () => ({
      lines: [
        ...skillCategories.map(
          (category) => `${category.name}: ${category.skills.join(", ")}`,
        ),
        "",
        `Core stack: ${techStack.join(" · ")}`,
      ],
    }),
  },
  experience: {
    description: "List recent roles",
    run: () => ({
      lines: experience.map(
        (item) => `${item.period}  ${item.role} @ ${item.company}`,
      ),
    }),
  },
  contact: {
    description: "Print contact details",
    run: () => ({
      lines: [
        siteConfig.email,
        siteConfig.location,
        "",
        "Type `open contact` to send a message.",
      ],
    }),
  },
  ls: {
    description: "List site pages",
    run: () => ({
      lines: footerNav.map((item) => item.href),
    }),
  },
  open: {
    description: "Navigate to a page",
    usage: "open [home|projects|services|about|contact]",
    run: (args, ctx) => {
      const target = (args[0] ?? "").toLowerCase();
      const href = routes[target];
      if (!href) {
        return {
          lines: [
            `Unknown page: ${target || "(none)"}`,
            "Try: home, projects, services, about, contact",
          ],
          error: true,
        };
      }
      ctx.navigate(href);
      return { lines: [`Opening ${href}…`], action: "close" };
    },
  },
  theme: {
    description: "Switch color theme",
    usage: "theme [light|dark|system]",
    run: (args, ctx) => {
      const next = (args[0] ?? "").toLowerCase();
      if (!["light", "dark", "system"].includes(next)) {
        return {
          lines: ["Usage: theme [light|dark|system]"],
          error: true,
        };
      }
      ctx.setTheme(next);
      return { lines: [`Theme set to ${next}.`] };
    },
  },
  location: {
    description: "Print current location",
    run: () => ({ lines: [siteConfig.location] }),
  },
  date: {
    description: "Print the current date",
    run: () => ({ lines: [new Date().toString()] }),
  },
  clear: {
    description: "Clear the screen",
    run: () => ({ lines: [], action: "clear" }),
  },
  exit: {
    description: "Close the terminal",
    run: () => ({ lines: ["Bye."], action: "close" }),
  },
};

export function runCommand(input: string, ctx: TerminalContext): CommandResult {
  const trimmed = input.trim();
  if (!trimmed) return { lines: [] };

  const [name, ...args] = trimmed.split(/\s+/);
  const command = commands[name.toLowerCase()];

  if (!command) {
    return {
      lines: [
        `Command not found: ${name}`,
        "Type `help` to see available commands.",
      ],
      error: true,
    };
  }

  return command.run(args, ctx);
}
