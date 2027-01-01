import Link from "next/link";
import { getGuidebookUrl } from "@/data/guidebooks";

export default function ScienceOlympiadPage() {
  const rulebookUrl = getGuidebookUrl("science-olympiad-2027");

  return (
    <div className="so-wrap">
      <Link className="so-crumb" href="/competitions">
        ‹ All competitions
      </Link>
      <div className="so-layout">
        <article className="so-main">
          <p className="so-eyebrow">The Innovation Hunt Presents</p>
          <h1 className="so-title">Science Olympiad 2027</h1>
          <p className="so-tagline">Think Deeper. Discover More.</p>
          <p className="so-lead">
            Challenge your scientific understanding, sharpen your
            problem-solving skills, and compete with students across Bangladesh
            in a fully online Olympiad.
          </p>

          <figure className="so-photo">
            <img
              src="/images/project/science-olympiad-2027-banner.png"
              alt="Illustrative scene of Bangladeshi college students discussing science and working through Olympiad practice problems."
            />
          </figure>

          <div className="so-hero" aria-label="Four Olympiad subjects">
            <div className="so-hero-copy">
              <p className="so-eyebrow">Nationwide · Fully Online</p>
              <div className="so-hero-title">
                Explore science.
                <br />
                <span>Challenge your mind.</span>
              </div>
              <p>
                Four subjects. Three educational levels. One platform for
                tomorrow&apos;s innovators.
              </p>
            </div>
            <div className="so-hero-subjects">
              <div className="so-subject-tile">
                <span className="so-subject-mark" aria-hidden="true">
                  ∑ π
                </span>
                <span className="so-subject-name">Mathematics</span>
              </div>
              <div className="so-subject-tile">
                <span className="so-subject-mark" aria-hidden="true">
                  F = ma
                </span>
                <span className="so-subject-name">Physics</span>
              </div>
              <div className="so-subject-tile">
                <span className="so-subject-mark" aria-hidden="true">
                  H₂O
                </span>
                <span className="so-subject-name">Chemistry</span>
              </div>
              <div className="so-subject-tile">
                <span className="so-subject-mark" aria-hidden="true">
                  DNA
                </span>
                <span className="so-subject-name">Biology</span>
              </div>
            </div>
          </div>

          <div className="so-facts">
            <div>
              <span className="so-cap">Eligibility</span>
              <strong>
                Classes 6–12 or equivalent, according to subject eligibility
              </strong>
            </div>
            <div>
              <span className="so-cap">Subjects</span>
              <strong>Mathematics, Physics, Chemistry &amp; Biology</strong>
            </div>
            <div>
              <span className="so-cap">Competition mode</span>
              <strong>Fully Online</strong>
            </div>
          </div>

          <section className="so-content" id="overview">
            <h2 className="so-section-head">Competition overview</h2>
            <p>
              Science Olympiad 2027 is a nationwide online academic competition
              presented by The Innovation Hunt, designed to encourage scientific
              curiosity, logical reasoning and problem-solving among school and
              college students.
            </p>
            <p>
              Participants will compete in subject- and
              educational-level-specific online assessments in Mathematics,
              Physics, Chemistry and Biology. Questions and assessment
              requirements will be appropriate to the participating educational
              level. The competition will be conducted entirely online, and
              participants from across Bangladesh are welcome to join.
            </p>
            <p>
              The official registration process, examination schedule, detailed
              assessment format and rules will be announced before the
              competition opens.
            </p>
          </section>

          <section className="so-content" id="categories">
            <h2 className="so-section-head">
              Olympiad categories &amp; eligibility
            </h2>
            <div className="so-cards">
              <div className="so-mini-card">
                <h3>Junior</h3>
                <p>Classes 6–8</p>
                <p className="so-note">Mathematics</p>
              </div>
              <div className="so-mini-card">
                <h3>Secondary</h3>
                <p>Classes 9–10</p>
                <p className="so-note">All four subjects</p>
              </div>
              <div className="so-mini-card">
                <h3>Higher Secondary</h3>
                <p>Classes 11–12 or equivalent</p>
                <p className="so-note">All four subjects</p>
              </div>
            </div>
            <div className="so-table-wrap so-subject-table">
              <table className="so-matrix">
                <thead>
                  <tr>
                    <th scope="col">Subject</th>
                    <th scope="col">
                      Junior
                      <br />
                      <small>6–8</small>
                    </th>
                    <th scope="col">
                      Secondary
                      <br />
                      <small>9–10</small>
                    </th>
                    <th scope="col">
                      Higher Secondary
                      <br />
                      <small>11–12</small>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Mathematics</td>
                    <td className="so-yes">Eligible</td>
                    <td className="so-yes">Eligible</td>
                    <td className="so-yes">Eligible</td>
                  </tr>
                  <tr>
                    <td>Physics</td>
                    <td className="so-no">—</td>
                    <td className="so-yes">Eligible</td>
                    <td className="so-yes">Eligible</td>
                  </tr>
                  <tr>
                    <td>Chemistry</td>
                    <td className="so-no">—</td>
                    <td className="so-yes">Eligible</td>
                    <td className="so-yes">Eligible</td>
                  </tr>
                  <tr>
                    <td>Biology</td>
                    <td className="so-no">—</td>
                    <td className="so-yes">Eligible</td>
                    <td className="so-yes">Eligible</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="so-note">
              University students are not eligible for the currently planned
              Olympiad categories. The final eligibility and registration
              requirements will be confirmed in the official rulebook.
            </p>
          </section>

          <section className="so-content" id="prizes">
            <h2 className="so-section-head">Prize pool &amp; awards</h2>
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
            <p className="so-note">
              The current award plan recognizes the top three participants in
              each eligible subject and educational-level group. Award details
              and any cash prize amounts will be announced separately.
            </p>
          </section>

          <section className="so-content" id="format">
            <h2 className="so-section-head">Competition format</h2>
            <div className="so-format-grid">
              <div className="so-format-card">
                <h3>Online subject-based assessment</h3>
                <p>
                  Participants will complete an online examination for their
                  selected eligible subject and educational level. The official
                  exam platform and joining instructions will be announced.
                </p>
              </div>
              <div className="so-format-card">
                <h3>Evaluation &amp; results</h3>
                <p>
                  Results will be evaluated according to the approved subject-
                  and level-specific assessment criteria. Winners will be
                  announced after the results are verified.
                </p>
              </div>
            </div>
            <h3 className="so-subhead">Assessment details</h3>
            <div className="so-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Competition mode</td>
                    <td>Fully Online</td>
                  </tr>
                  <tr>
                    <td>Exam platform</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Question format</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Exam duration</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Total marks &amp; scoring</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Exam language</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Subject registration limits</td>
                    <td>To Be Announced</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="so-content" id="rules">
            <h2 className="so-section-head">
              Rules &amp; competition guidelines
            </h2>
            <p>
              Detailed competition rules will be published in the official
              Olympiad rulebook before registration opens.
            </p>
            <ul className="so-rule-list">
              <li>
                Participants must meet the eligibility requirements for their
                selected subject and educational level.
              </li>
              <li>
                Participants must provide accurate registration and educational
                information.
              </li>
              <li>
                Participants must follow the official examination instructions,
                approved timings and technical requirements.
              </li>
              <li>
                Unauthorized assistance, impersonation, plagiarism or violation
                of examination rules may result in disqualification.
              </li>
              <li>
                Permitted materials, calculator use, online examination
                procedures, scoring and tie-breaking rules will be specified in
                the official rulebook.
              </li>
            </ul>
          </section>

          <section className="so-content" id="timeline">
            <h2 className="so-section-head">Competition timeline</h2>
            <div className="so-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>Date &amp; Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Official competition launch</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Registration opens</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Registration deadline</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Examination schedule publication</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Online Olympiad examination</td>
                    <td>To Be Announced</td>
                  </tr>
                  <tr>
                    <td>Official result publication</td>
                    <td>To Be Announced</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="so-note">
              Published examination times will be in Bangladesh Standard Time
              (BST, UTC+6).
            </p>
          </section>

          <section className="so-content" id="registration-fees">
            <h2 className="so-section-head">Registration fees</h2>
            <div className="so-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Competition</th>
                    <th>Registration fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Science Olympiad 2027</td>
                    <td>To Be Announced</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="so-note">
              Registration fees and payment instructions will be published
              through the official registration channels once confirmed.
            </p>
          </section>

          <section className="so-content" id="recognition">
            <h2 className="so-section-head">Awards &amp; recognition</h2>
            <p>
              The planned awards include Champion, 1st Runner-up and 2nd
              Runner-up in every eligible subject-level group. The award format,
              certificate availability and any additional recognition will be
              announced with the official competition details.
            </p>
          </section>

          <section className="so-content">
            <h2 className="so-section-head">Event details</h2>
            <dl className="so-event-grid">
              <dt>Event</dt>
              <dd>Science Olympiad 2027</dd>
              <dt>Presented by</dt>
              <dd>The Innovation Hunt</dd>
              <dt>Competition mode</dt>
              <dd>Fully Online</dd>
              <dt>Coverage</dt>
              <dd>Nationwide · Bangladesh</dd>
              <dt>Exam platform</dt>
              <dd>To Be Announced</dd>
              <dt>Competition date</dt>
              <dd>To Be Announced</dd>
              <dt>Registration status</dt>
              <dd>Coming Soon</dd>
            </dl>
          </section>
        </article>

        <aside
          className="so-registration"
          id="registration"
          aria-labelledby="so-reg-title"
        >
          <div className="so-label">Registration</div>
          <h2 className="so-reg-title" id="so-reg-title">
            Coming Soon
          </h2>
          <p className="so-reg-sub">
            Registration is not open yet. Official details will be published
            before the competition launches.
          </p>
          <dl className="so-reg-details">
            <div>
              <dt>Registration opens</dt>
              <dd>To Be Announced</dd>
            </div>
            <div>
              <dt>Registration fee</dt>
              <dd>To Be Announced</dd>
            </div>
            <div>
              <dt>Competition date</dt>
              <dd>To Be Announced</dd>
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
          <button type="button" className="so-btn primary" disabled>
            Register on Festogy · Coming Soon
          </button>
          <a
            className="so-btn active"
            href={rulebookUrl}
            download="Science_Olympiad_2027_Rulebook.pdf"
          >
            Download Rulebook (PDF)
          </a>
          <hr className="so-panel-divider" />
          <div className="so-resources-title">Competition resources</div>
          <button type="button" className="so-btn" disabled>
            Examination Schedule (PDF)
          </button>
          <button type="button" className="so-btn" disabled>
            Join Online Examination
          </button>
          <button type="button" className="so-btn" disabled>
            View Results
          </button>
          <p className="so-footnote">
            The examination link and instructions will be released through
            official channels. All resources will be activated when confirmed.
          </p>
          <p className="so-footnote">No payment is collected on this website.</p>
        </aside>
      </div>
    </div>
  );
}
