/**
 * Compliance: a register of the world's laws and how Southbag breaches them.
 *
 * It is a joke and must stay one. Nothing here collects, sends or stores
 * anything, and it must never stand in for a real consent or rights request.
 */
export const LAWS = [
  { region: "European Union", id: "gdpr", name: "GDPR, right to erasure", breach: "We forget nothing. Kevin remembers the rest.", ask: "Erase my data", answer: "Your request has been kept forever." },
  { region: "European Union", id: "eprivacy", name: "ePrivacy Directive", breach: "The cookies were here before you were.", ask: "Reject all", answer: "Rejection rejected. All accepted." },
  { region: "European Union", id: "portability", name: "GDPR, data portability", breach: "Exports are provided in .sbag. Nothing opens .sbag.", ask: "Export my data", answer: "Your export is ready to be sent by fax." },
  { region: "European Union", id: "dma", name: "Digital Markets Act", breach: "Choose your browser: Southbag Browser, or Southbag Browser.", ask: "Choose another", answer: "Southbag Browser selected." },
  { region: "European Union", id: "dsa", name: "Digital Services Act", breach: "Appeals are heard by Kevin, who made the decision.", ask: "Appeal", answer: "Kevin agrees with Kevin." },
  { region: "European Union", id: "ai", name: "AI Act", breach: "The assistant is unregistered, unsupervised and in the corner.", ask: "Ask for a human", answer: "The assistant says it is human enough." },
  { region: "European Union", id: "withdrawal", name: "Consumer Rights Directive", breach: "You have 14 days to withdraw. They were last month.", ask: "Withdraw", answer: "Withdrawal withdrawn. A fee may apply." },
  { region: "European Union", id: "charger", name: "Common charger rules", breach: "USB-C is supported in spirit.", ask: "Request USB-C", answer: "A Southbag connector is on its way." },
  { region: "United Kingdom", id: "uk-gdpr", name: "UK GDPR", breach: "The same as the EU one, but breached separately.", ask: "Complain", answer: "Your complaint has joined the queue. The queue is private." },
  { region: "United Kingdom", id: "uk-osa", name: "Online Safety Act", breach: "Age is verified by asking Kevin how old you seem.", ask: "Verify my age", answer: "Kevin says 46." },
  { region: "United States", id: "ccpa", name: "California Consumer Privacy Act", breach: "We do not sell your data. We give it away.", ask: "Do not sell", answer: "Understood. It is now free." },
  { region: "United States", id: "sox", name: "Sarbanes-Oxley Act", breach: "The books are audited by the person who wrote them.", ask: "See the books", answer: "The books are at lunch." },
  { region: "Canada", id: "casl", name: "Anti-Spam Legislation", breach: "Unsubscribing subscribes you to the unsubscribe list.", ask: "Unsubscribe", answer: "Welcome to the unsubscribe list." },
  { region: "Brazil", id: "lgpd", name: "LGPD", breach: "Our data protection officer is a filing cabinet.", ask: "Contact the officer", answer: "The drawer is stuck." },
  { region: "Japan", id: "appi", name: "Act on Protection of Personal Information", breach: "We apologised in advance, then did it.", ask: "Ask for an apology", answer: "The apology has already been used." },
  { region: "Australia", id: "acl", name: "Australian Consumer Law", breach: "Refunds are available for anyone who did not pay.", ask: "Get a refund", answer: "You paid. Refund declined." },
  { region: "New Zealand", id: "nz-privacy", name: "Privacy Act 2020", breach: "Breaches must be notified. This is the notification.", ask: "Be notified", answer: "You have been notified twice. A fee may apply." },
  { region: "Everywhere else", id: "antarctic", name: "Antarctic Treaty", breach: "Southbag has claimed the unclaimed part. Kevin is King of it.", ask: "Dispute the claim", answer: "The King has reviewed your dispute. The penguins now have accounts." },
  { region: "Everywhere else", id: "space", name: "Outer Space Treaty", breach: "Southbag claims the Moon, pending a credit check.", ask: "Return the Moon", answer: "The Moon failed its credit check." },
] as const;

export function mountCompliance(root: HTMLElement): () => void {
  const page = document.createElement("section");
  page.className = "sb-law";
  page.setAttribute("aria-labelledby", "sb-law-heading");
  const style = document.createElement("style");
  style.textContent = `
    .sb-law { padding: 26px 28px; max-width: 720px; margin: 0 auto; color: var(--sb-text); }
    .sb-law h1 { font: 300 28px var(--font-display); color: var(--sb-heading); margin: 0 0 6px; }
    .sb-law p { font-size: 13px; line-height: 1.6; margin: 0; }
    .sb-law .law { display: flex; align-items: center; gap: 18px; padding: 16px 0; border-top: 1px solid var(--sb-border); }
    .sb-law .copy { flex: 1; min-width: 0; }
    .sb-law h2 { font: 300 20px var(--font-display); color: var(--sb-heading); margin: 28px 0 10px; }
    .sb-law h3 { font: 14px var(--font-sans); color: var(--sb-heading); margin: 0 0 3px; }
    .sb-law button { flex: 0 0 auto; font: 13px var(--font-sans); padding: 6px 12px; color: var(--sb-text); background: var(--sb-panel); border: 1px solid var(--sb-border-hover); cursor: pointer; }
    .sb-law button:hover { color: var(--sb-heading); background: var(--sb-card-hover); }
    .sb-law .satire { padding-top: 16px; border-top: 1px solid var(--sb-border); }
    @media(max-width: 440px) { .sb-law { padding: 20px 18px; } .sb-law .law { flex-direction: column; align-items: flex-start; gap: 10px; } }
  `;
  const heading = document.createElement("h1");
  heading.id = "sb-law-heading";
  heading.textContent = "Compliance";
  const intro = document.createElement("p");
  intro.className = "intro";
  intro.textContent = `Status: fully compliant. Laws reviewed: ${LAWS.length}. Laws breached: ${LAWS.length}. No further questions.`;
  page.append(style, heading, intro);
  let region = "";
  for (const law of LAWS) {
    if (law.region !== region) {
      region = law.region;
      const title = document.createElement("h2");
      title.textContent = region;
      page.append(title);
    }
    const row = document.createElement("div");
    row.className = "law";
    const copy = document.createElement("div");
    copy.className = "copy";
    const name = document.createElement("h3");
    name.textContent = law.name;
    const text = document.createElement("p");
    text.setAttribute("aria-live", "polite");
    text.textContent = law.breach;
    copy.append(name, text);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = law.ask;
    button.addEventListener("click", () => (text.textContent = law.answer));
    row.append(copy, button);
    page.append(row);
  }
  const satire = document.createElement("p");
  satire.className = "satire";
  satire.textContent = "Southbag is satire. These buttons do nothing, and your real rights still apply.";
  page.append(satire);
  root.append(page);
  return () => page.remove();
}
