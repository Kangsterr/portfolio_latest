// Interview prep section. Content comes from github.com/Kangsterr/Data-science-Interview-prep.
export default function InterviewPrep() {
  return (
    <section id="prep">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="label">Data science foundations</p>
            <h2>Material and practice for data science interviews.</h2>
            <p className="note">What I use to prepare, shared free: a Python cheatsheet, a graded problem set with worked solutions, and my machine learning and deep learning material.</p>
          </div>
          <a className="repo-link" href="https://github.com/Kangsterr/Data-science-Interview-prep">View repo on GitHub →</a>
        </div>
        <div className="prep-grid">
          <article className="nb">
            <div className="nb-bar"><i /><i /><i /><span>Python_cheatsheet_cleaned.ipynb</span></div>
            <div className="nb-body">
              <h3>Python cheatsheet</h3>
              <p>Quick-reference patterns with runnable examples, for the night before an interview.</p>
              <div className="chips"><span>dictionaries</span><span>lists &amp; slicing</span><span>string formatting</span><span>list comprehensions</span><span>range loops</span><span>recursion</span><span>lambdas</span><span>arrays</span><span>nested dicts</span></div>
              <a className="nb-link" href="https://github.com/Kangsterr/Data-science-Interview-prep/blob/main/Python_cheatsheet_cleaned.ipynb">Open notebook →</a>
            </div>
          </article>
          <article className="nb">
            <div className="nb-bar"><i /><i /><i /><span>Python_practice.ipynb</span></div>
            <div className="nb-body">
              <h3>Practice problems</h3>
              <p>24 graded problems plus 5 mock interview questions, each with a worked solution.</p>
              <div className="diff-bar" role="img" aria-label="10 easy, 12 medium, 2 medium-hard">
                <span style={{ flex: 10, background: "var(--b1)" }} /><span style={{ flex: 12, background: "var(--b3)" }} /><span style={{ flex: 2, background: "var(--b4)" }} />
              </div>
              <div className="diff-legend"><span><i style={{ background: "var(--b1)" }}></i>10 easy</span><span><i style={{ background: "var(--b3)" }}></i>12 medium</span><span><i style={{ background: "var(--b4)" }}></i>2 medium-hard</span></div>
              <ul>
                <li>Group anagrams <em>medium</em></li>
                <li>Merge two sorted lists <em>medium</em></li>
                <li>Flatten nested JSON into rows <em>medium</em></li>
                <li>Minimum-length subarray with sum ≥ target <em>medium-hard</em></li>
              </ul>
              <a className="nb-link" href="https://github.com/Kangsterr/Data-science-Interview-prep/blob/main/Python_practice.ipynb">Open notebook →</a>
            </div>
          </article>
          <article className="nb nb-wide">
            <div className="nb-bar"><i /><i /><i /><span>material/machine-learning</span></div>
            <div className="nb-body">
              <div className="nb-text">
                <h3>Machine learning material</h3>
                <p>25 topics, from linear regression and tree ensembles to evaluation metrics and putting a model in production, written the way I&apos;d explain them in an interview.</p>
                <div className="chips"><span>regression</span><span>classification</span><span>trees &amp; boosting</span><span>unsupervised</span><span>metrics</span><span>time series</span><span>production</span></div>
              </div>
              <a className="nb-link" href="/notes/ml">Read the material →</a>
            </div>
          </article>
          <article className="nb nb-wide">
            <div className="nb-bar"><i /><i /><i /><span>material/deep-learning</span></div>
            <div className="nb-body">
              <div className="nb-text">
                <h3>Deep learning material</h3>
                <p>26 topics, from backpropagation and weight initialization to optimizers, CNNs, LSTMs and autoencoders, with my own diagrams and worked examples.</p>
                <div className="chips"><span>backprop</span><span>activations</span><span>training problems</span><span>optimizers</span><span>CNNs</span><span>RNNs &amp; LSTMs</span><span>autoencoders</span></div>
              </div>
              <a className="nb-link" href="/notes/dl">Read the material →</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
