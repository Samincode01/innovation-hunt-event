import Link from "next/link";
import { getGuidebookUrl } from "@/data/guidebooks";

const HACK_THE_NORM_REG_URL =
  "https://www.festogy.com/events/the-innovation-hunt-season-1-2027-noakhali-regional-round/activities/hackathon-online-preliminary-round-06e010c9";

export default function HackTheNormPage() {
  const rulebookUrl = getGuidebookUrl("hack-the-norm-2027");

  return (
    <div className="so-wrap">
      <Link className="so-crumb" href="/competitions">
        ‹ All competitions
      </Link>
      <div className="so-layout">
        <article className="so-main">
          <p className="so-eyebrow">The Innovation Hunt Presents</p>
          <h1 className="so-title">HACK THE NORM 2027</h1>
          <p className="so-tagline">Break the Norm. Build the Future.</p>
          <p className="so-lead">
            Pitch your idea in the free preliminary round, qualify for the
            online final, and present your working prototype to a panel of
            judges.
          </p>

          <figure className="so-photo htn-photo">
            <img
              src="/images/project/03_Hackathon.png"
              alt="Students collaborating on a hackathon project."
            />
          </figure>

          <div className="so-facts">
            <div>
              <span className="so-cap">Eligibility</span>
              <strong>
                College and University (Undergraduate) students;
                cross-institution teams allowed
              </strong>
            </div>
            <div>
              <span className="so-cap">Team size</span>
              <strong>1–3 members</strong>
            </div>
            <div>
              <span className="so-cap">Competition mode</span>
              <strong>Fully Online</strong>
            </div>
          </div>

          <section className="so-content" id="overview">
            <h2 className="so-section-head">Competition overview</h2>
            <p>
              HACK THE NORM 2027 is a fully online hackathon presented by The
              Innovation Hunt, where students collaborate to design and develop
              digital solutions addressing real-world problems. The competition
              consists of a free online preliminary round and an online final.
              The top 30 teams are expected to qualify for the final, subject to
              revision by the organizing authority. Only selected finalist teams
              pay the applicable final registration fee.
            </p>
          </section>

          <section className="so-content" id="prizes">
            <div className="so-prizes">
              <div className="so-prize-title">
                <span>Total cash prize pool</span>
                <strong>To Be Announced</strong>
              </div>
              <div className="so-cards">
                <div className="so-mini-card">
                  <h3>Champion</h3>
                  <p>To Be Announced</p>
                </div>
                <div className="so-mini-card">
                  <h3>1st Runner-up</h3>
                  <p>To Be Announced</p>
                </div>
                <div className="so-mini-card">
                  <h3>2nd Runner-up</h3>
                  <p>To Be Announced</p>
                </div>
              </div>
            </div>
          </section>

          <section className="so-content" id="themes">
            <h2 className="so-section-head">Indicative competition themes</h2>
            <div className="so-pills">
              <span className="so-pill">Sustainability</span>
              <span className="so-pill">Campus Life</span>
              <span className="so-pill">Health</span>
              <span className="so-pill">Digital Bangladesh</span>
            </div>
            <p className="so-note">
              Detailed final-round instructions, including any applicable theme
              or problem statement, will be communicated to selected finalist
              teams before the final submission deadline.
            </p>
          </section>

          <section className="so-content" id="format">
            <h2 className="so-section-head">Competition format</h2>
            <div className="so-format-grid">
              <div className="so-format-card">
                <h3>Round 1 · Online Preliminary</h3>
                <p>
                  Submit an original project abstract (max. two pages) or a 3–5
                  minute pitch video.
                </p>
                <p className="htn-deadline">Deadline: 15 January 2027</p>
              </div>
              <div className="so-format-card">
                <h3>Round 2 · Online Final</h3>
                <p>
                  Submit a working prototype and supporting materials, then
                  present live via Google Meet.
                </p>
                <p className="htn-deadline">Submission: 27 January 2027</p>
              </div>
            </div>
          </section>

          <section className="so-content" id="rules">
            <h2 className="so-section-head">Rules &amp; competition format</h2>
            <ul className="so-rule-list">
              <li>
                Participants must submit an original project abstract (PDF,
                maximum two pages) or a 3–5 minute pitch video through the
                official form before the preliminary deadline, including team
                and institution details.
              </li>
              <li>
                Copied submissions or fully AI-generated work without original
                contribution will result in disqualification.
              </li>
              <li>
                Preliminary judging scores will be averaged. Ties will be
                resolved by solution idea, followed by problem clarity and the
                referee&apos;s decision.
              </li>
              <li>
                Selected finalists must complete registration and fee payment by
                22 January 2027.
              </li>
              <li>
                Final project files, prototypes and supporting materials must be
                submitted by 27 January 2027.
              </li>
              <li>
                Any programming language, framework or open-source library may
                be used; credit all third-party components.
              </li>
              <li>
                Participants must ensure access to a suitable computer, stable
                internet connection and necessary equipment.
              </li>
              <li>
                Each team must submit a GitHub or Google Drive project link,
                plus a demo video (maximum two minutes) or a five-slide
                presentation.
              </li>
              <li>
                Finalist teams must attend their assigned Google Meet
                presentation session.
              </li>
              <li>
                Each team has three minutes to present, followed by two minutes
                of questions from judges.
              </li>
              <li>
                Final ties: working prototype, followed by problem
                identification and innovation, and the referee&apos;s decision.
              </li>
              <li>
                Plagiarism or copying another team&apos;s work will result in
                disqualification.
              </li>
              <li>
                The organizing authority may revise the schedule or rules with
                notice. The judges&apos; decisions are final.
              </li>
            </ul>
          </section>

          <section className="so-content" id="timeline">
            <h2 className="so-section-head">Competition timeline</h2>
            <div className="so-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date &amp; Time (BST)</th>
                    <th>Activity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>27 Dec 2026</td>
                    <td>Online preliminary submissions open</td>
                  </tr>
                  <tr>
                    <td>15 Jan 2027, 11:59 PM</td>
                    <td>Online preliminary submission deadline</td>
                  </tr>
                  <tr>
                    <td>16–17 Jan 2027</td>
                    <td>Preliminary judging and evaluation</td>
                  </tr>
                  <tr>
                    <td>18 Jan 2027</td>
                    <td>Selected finalists announced via email</td>
                  </tr>
                  <tr>
                    <td>22 Jan 2027, 11:59 PM</td>
                    <td>Finalist registration and fee payment deadline</td>
                  </tr>
                  <tr>
                    <td>27 Jan 2027, 11:59 PM</td>
                    <td>Final project submission deadline</td>
                  </tr>
                  <tr>
                    <td>28 Jan 2027</td>
                    <td>Final presentation schedule publication</td>
                  </tr>
                  <tr>
                    <td>29 Jan 2027, 5:30 PM</td>
                    <td>Google Meet link activation</td>
                  </tr>
                  <tr>
                    <td>29 Jan 2027, 6:00–11:00 PM</td>
                    <td>Online final presentations and judging</td>
                  </tr>
                  <tr>
                    <td>30 Jan 2027</td>
                    <td>Official result publication</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="so-note">
              All times are in Bangladesh Standard Time (UTC+6). Individual
              presentation schedules and joining instructions will be shared
              with selected teams.
            </p>
          </section>

          <section className="so-content" id="preliminary-judging">
            <h2 className="so-section-head">Preliminary judging criteria</h2>
            <div className="so-table-wrap">
              <table className="htn-weight-table">
                <thead>
                  <tr>
                    <th>Criteria</th>
                    <th>Weight</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Problem Clarity</td>
                    <td>25%</td>
                  </tr>
                  <tr>
                    <td>Solution Idea</td>
                    <td>30%</td>
                  </tr>
                  <tr>
                    <td>Feasibility</td>
                    <td>25%</td>
                  </tr>
                  <tr>
                    <td>Presentation Clarity</td>
                    <td>20%</td>
                  </tr>
                  <tr className="htn-total-row">
                    <td>Total</td>
                    <td>100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="so-content" id="final-judging-criteria">
            <h2 className="so-section-head">Final judging criteria</h2>
            <div className="so-table-wrap">
              <table className="htn-weight-table">
                <thead>
                  <tr>
                    <th>Criteria</th>
                    <th>Weight</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Problem Identification and Innovation</td>
                    <td>30%</td>
                  </tr>
                  <tr>
                    <td>Working Prototype and Technical Implementation</td>
                    <td>30%</td>
                  </tr>
                  <tr>
                    <td>Feasibility and Impact</td>
                    <td>20%</td>
                  </tr>
                  <tr>
                    <td>Presentation and Demo</td>
                    <td>20%</td>
                  </tr>
                  <tr className="htn-total-row">
                    <td>Total</td>
                    <td>100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="so-content" id="registration-fees">
            <h2 className="so-section-head">Registration fees</h2>
            <div className="so-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Competition Round</th>
                    <th>Registration Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Online Preliminary Round</td>
                    <td>Free</td>
                  </tr>
                  <tr>
                    <td>Online Final Round (selected finalists)</td>
                    <td>To Be Announced</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="so-content" id="benefits">
            <h2 className="so-section-head">What participants receive</h2>
            <div className="so-format-grid">
              <div className="so-format-card">
                <h3>Online preliminary round</h3>
                <p>Digital Certificate of Participation</p>
              </div>
              <div className="so-format-card">
                <h3>Online final round</h3>
                <p>
                  Digital Certificate of Participation; opportunity to compete
                  for cash prizes
                </p>
              </div>
            </div>
          </section>

          <section className="so-content" id="awards">
            <h2 className="so-section-head">Awards &amp; recognition</h2>
            <p>
              Cash prizes will be awarded to the top three winning teams. The
              total cash prize pool and individual prize amounts will be
              announced later. Cash prizes are awarded per winning team.
            </p>
          </section>

          <section className="so-content" id="event-details">
            <h2 className="so-section-head">Event details</h2>
            <dl className="so-event-grid">
              <dt>Event</dt>
              <dd>HACK THE NORM 2027 — The Innovation Hunt</dd>
              <dt>Mode</dt>
              <dd>Fully Online</dd>
              <dt>Final judging platform</dt>
              <dd>Google Meet</dd>
              <dt>Final judging</dt>
              <dd>29 January 2027, 6:00–11:00 PM (BST)</dd>
              <dt>Result publication</dt>
              <dd>30 January 2027</dd>
            </dl>
          </section>
        </article>

        <aside
          className="so-registration"
          id="registration"
          aria-labelledby="htn-reg-title"
        >
          <div className="so-label">Registration</div>
          <h2 className="so-reg-title" id="htn-reg-title">
            Free Preliminary Round
          </h2>
          <p className="so-reg-sub">Final round fee: To Be Announced</p>
          <dl className="so-reg-details">
            <div>
              <dt>Preliminary deadline</dt>
              <dd>15 Jan 2027</dd>
            </div>
            <div>
              <dt>Final judging</dt>
              <dd>29 Jan 2027</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>Fully Online</dd>
            </div>
            <div>
              <dt>Prize pool</dt>
              <dd>To Be Announced</dd>
            </div>
          </dl>

          <a
            className="so-btn primary-active"
            href={HACK_THE_NORM_REG_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register on Festogy
          </a>
          <a
            className="so-btn active"
            href={rulebookUrl}
            download="HACK_THE_NORM_2027_Rulebook.pdf"
          >
            Download Rulebook (PDF)
          </a>

          <hr className="so-panel-divider" />
          <div className="so-resources-title">Finalist resources</div>
          <button type="button" className="so-btn" disabled>
            Selected Finalist Teams
          </button>
          <p className="so-small">Available 18 January 2027</p>
          <button type="button" className="so-btn" disabled>
            Final Presentation Schedule (PDF)
          </button>
          <p className="so-small">Available 28 January 2027</p>
          <button type="button" className="so-btn" disabled>
            Join Google Meet
          </button>
          <p className="so-small">Opens 29 January, 5:30 PM (BST)</p>

          <hr className="so-panel-divider" />
          <div className="so-resources-title">Final judging</div>
          <p className="htn-judging-date">29 January 2027</p>
          <p className="htn-judging-meta">6:00 PM–11:00 PM (BST)</p>
          <p className="htn-judging-meta">Result publication: 30 January</p>
          <p className="so-footnote">
            Selected finalist teams will receive their presentation slots and
            the Google Meet link via email.
          </p>
          <p className="so-footnote">No payment is collected on this website.</p>
        </aside>
      </div>
    </div>
  );
}
