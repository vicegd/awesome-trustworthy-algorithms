# Awesome Trustworthy Algorithms

A curated list of tools, standards, papers and books for building algorithms that deserve the trust we place in them.

The list is organized by the 23 properties, in three dimensions, of the framework [What makes algorithms trustworthy?](https://trustworthy-algorithms.com/framework). Each property answers one question about an algorithm. The list covers deployed algorithmic systems in general, not only machine learning.

## Contents

- [Frameworks, standards and regulation](#frameworks-standards-and-regulation)
- [Technical dimension](#technical-dimension)
  - [Containment](#containment)
  - [Correctness](#correctness)
  - [Efficiency](#efficiency)
  - [Integrity](#integrity)
  - [Observability](#observability)
  - [Privacy](#privacy)
  - [Provenance](#provenance)
  - [Resilience](#resilience)
  - [Reversibility](#reversibility)
  - [Robustness](#robustness)
  - [Safety](#safety)
  - [Security](#security)
- [Socio-technical dimension](#socio-technical-dimension)
  - [Communication](#communication)
  - [Explainability](#explainability)
  - [Interpretability](#interpretability)
  - [Reliance](#reliance)
  - [Supervision](#supervision)
- [Social dimension](#social-dimension)
  - [Accessibility](#accessibility)
  - [Accountability](#accountability)
  - [Autonomy](#autonomy)
  - [Beneficence](#beneficence)
  - [Contestability](#contestability)
  - [Fairness](#fairness)
- [Incidents](INCIDENTS.md): real cases in which an algorithm failed people, linked to the properties that were missing *(separate file)*.
- [Venues](VENUES.md): conferences and journals where research on trustworthy algorithms is published *(separate file)*.

## Frameworks, standards and regulation

- [Ethics Guidelines for Trustworthy AI](https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai) *(Guideline)*: The European Commission's High-Level Expert Group on AI: seven requirements for lawful, ethical and robust AI (2019).
- [EU Artificial Intelligence Act (Regulation (EU) 2024/1689)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) *(Regulation)*: Risk-based European law on AI, with obligations on data, documentation, transparency, human oversight, accuracy, robustness and cybersecurity.
- [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) *(Standard)*: SQuaRE product quality model for systems and software, covering functional suitability, performance efficiency, reliability, security, safety and inclusivity.
- [ISO/IEC 25059:2023](https://www.iso.org/standard/80655.html) *(Standard)*: Extension of the SQuaRE quality model for AI systems, adding robustness, transparency, user controllability, intervenability and societal risk mitigation.
- [ISO/IEC 42001:2023](https://www.iso.org/standard/81230.html) *(Standard)*: Management system for organizations that develop or use AI.
- [ISO/IEC TR 24028:2020](https://www.iso.org/standard/77608.html) *(Standard)*: Overview of trustworthiness in AI: transparency, controllability, threats, and how to assess reliability, safety, security and privacy.
- [NIST AI Risk Management Framework (AI RMF 1.0)](https://www.nist.gov/itl/ai-risk-management-framework) *(Standard)*: Voluntary framework to govern, map, measure and manage the risks of AI systems, with characteristics of trustworthy AI.
- [OECD AI Principles](https://oecd.ai/en/ai-principles) *(Guideline)*: Intergovernmental principles for trustworthy AI adopted by OECD members and partners (2019, updated 2024).

## Technical dimension

### Containment

*How far can a failure or a compromise spread?* ([About this property](https://trustworthy-algorithms.com/properties/containment))

- [Firecracker](https://github.com/firecracker-microvm/firecracker) *(Tool)*: Lightweight microVM isolation used to sandbox untrusted workloads and autonomous code-execution agents.
- [gVisor](https://github.com/google/gvisor) *(Tool)*: Application kernel that isolates containers from the host.
- [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) *(Standard)*: Architecture in which no component is trusted by default, limiting how far a compromise can spread.
- [Open Policy Agent (OPA)](https://github.com/open-policy-agent/opa) *(Tool)*: Policy engine for enforcing fine-grained capability boundaries, action quotas and least-privilege tool scopes.

### Correctness

*Does it do what its specification requires under nominal conditions, reproducibly?* ([About this property](https://trustworthy-algorithms.com/properties/correctness))

- [Dafny](https://github.com/dafny-lang/dafny) *(Tool)*: Programming language with a built-in verifier: specifications and proofs of correctness checked as you write the code.
- [Hypothesis](https://github.com/HypothesisWorks/hypothesis) *(Tool)*: Property-based testing for Python: generates inputs that try to break the properties a function should satisfy.
- [TLA+](https://lamport.azurewebsites.net/tla/tla.html) *(Tool)*: Specification language and model checker for concurrent and distributed algorithms.

### Efficiency

*Does it achieve its function within bounds of time, memory, and energy?* ([About this property](https://trustworthy-algorithms.com/properties/efficiency))

- [CodeCarbon](https://github.com/mlco2/codecarbon) *(Tool)*: Estimates the energy use and carbon emissions of running code.
- [Energy and Policy Considerations for Deep Learning in NLP](https://arxiv.org/abs/1906.02243) *(Paper)*: Strubell, Ganesh and McCallum (2019): the energy and carbon cost of training large models.
- [MLPerf benchmarks (MLCommons)](https://mlcommons.org/benchmarks/) *(Benchmark)*: Industry benchmarks of training and inference performance, including power.

### Integrity

*Do data, models, and computations remain free of corruption and improper alteration?* ([About this property](https://trustworthy-algorithms.com/properties/integrity))

- [Data Validation for Machine Learning](https://proceedings.mlsys.org/paper_files/paper/2019/hash/928f1160e52192e3e0017fb63ab65391-Abstract.html) *(Paper)*: Breck et al. (2019): schema and pipeline validation to detect silent data corruption and training-serving skew in ML systems.
- [in-toto](https://in-toto.io/) *(Tool)*: Framework to verify that every step of a software supply chain was carried out as intended.
- [Sigstore](https://www.sigstore.dev/) *(Tool)*: Signing and transparency log for software artifacts, so that tampering can be detected.

### Observability

*Can its internal state be inferred from outside while it runs?* ([About this property](https://trustworthy-algorithms.com/properties/observability))

- [Evidently](https://github.com/evidentlyai/evidently) *(Tool)*: Open-source monitoring of data drift and model quality in production.
- [Langfuse](https://github.com/langfuse/langfuse) *(Tool)*: Open-source observability, tracing and evaluation platform for LLM and agent applications, built on OpenTelemetry.
- [OpenTelemetry](https://opentelemetry.io/) *(Tool)*: Vendor-neutral standard and tools for traces, metrics and logs.

### Privacy

*Does it limit what can be learned about a person from it?* ([About this property](https://trustworthy-algorithms.com/properties/privacy))

- [differential-privacy](https://github.com/google/differential-privacy) *(Tool)*: Google's differential privacy libraries.
- [Opacus](https://github.com/pytorch/opacus) *(Tool)*: Training PyTorch models with differential privacy.
- [OpenDP](https://opendp.org/) *(Tool)*: Community library of vetted differential privacy algorithms.
- [The Algorithmic Foundations of Differential Privacy](https://doi.org/10.1561/0400000042) *(Book)*: Dwork and Roth (2014): the reference text on differential privacy.

### Provenance

*Where does each data item, model, or artifact come from, and under which conditions may it be used?* ([About this property](https://trustworthy-algorithms.com/properties/provenance))

- [C2PA](https://c2pa.org/) *(Standard)*: Open standard to attach verifiable provenance (content credentials) to images, video and documents.
- [Datasheets for Datasets](https://doi.org/10.1145/3458723) *(Paper)*: Gebru et al. (2021): a standard set of questions documenting how a dataset was created and may be used.
- [OpenMetadata](https://github.com/open-metadata/OpenMetadata) *(Tool)*: Open-source metadata platform for data discovery, lineage and governance.
- [SLSA](https://slsa.dev/) *(Standard)*: Supply-chain Levels for Software Artifacts: levels of assurance about how an artifact was built.

### Resilience

*Does it keep its essential function and recover when components fail?* ([About this property](https://trustworthy-algorithms.com/properties/resilience))

- [Chaos Mesh](https://github.com/chaos-mesh/chaos-mesh) *(Tool)*: Cloud-native chaos engineering platform for injecting component, network and I/O faults to verify graceful degradation and recovery.
- [Chaos Monkey](https://github.com/Netflix/chaosmonkey) *(Tool)*: Randomly terminates instances in production to check that services survive failures.
- [Resilience4j](https://github.com/resilience4j/resilience4j) *(Tool)*: Fault-tolerance library implementing circuit breakers, fallbacks, retries and bulkheads for resilient service continuity.
- [Site Reliability Engineering books](https://sre.google/books/) *(Book)*: Google's books on running reliable systems, free to read online.

### Reversibility

*Can the effects of an action be undone, returning to a valid state?* ([About this property](https://trustworthy-algorithms.com/properties/reversibility))

- [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) *(Guide)*: Storing every change as an event, so that past states can be rebuilt and changes reverted.
- [Machine Unlearning](https://doi.org/10.1109/SP40001.2021.00019) *(Paper)*: Bourtoule et al. (2021): removing the influence of specific training data points from a trained model without full retraining.
- [Sagas](https://doi.org/10.1145/38713.38742) *(Paper)*: Garcia-Molina and Salem (1987): long-lived transactions undone through compensating actions.

### Robustness

*Does output quality hold under noisy, unexpected, or shifted inputs?* ([About this property](https://trustworthy-algorithms.com/properties/robustness))

- [Alibi Detect](https://github.com/SeldonIO/alibi-detect) *(Tool)*: Open-source library for outlier, distribution-drift and out-of-distribution detection across tabular, text and vision inputs.
- [Benchmarking Neural Network Robustness to Common Corruptions and Perturbations](https://openreview.net/forum?id=HJz6tiCqYm) *(Paper)*: Hendrycks and Dietterich (2019): standardized benchmarks for non-adversarial corruption and perturbation robustness (ImageNet-C/P).
- [OpenOOD](https://github.com/Jingkang50/OpenOOD) *(Benchmark)*: Unified benchmark and evaluation suite for out-of-distribution detection and selective abstention under shift.
- [WILDS](https://wilds.stanford.edu/) *(Benchmark)*: Datasets with real distribution shifts, to test models beyond their training conditions.

### Safety

*Does it avoid causing unacceptable direct harm to people, organizations, or the environment?* ([About this property](https://trustworthy-algorithms.com/properties/safety))

- [Concrete Problems in AI Safety](https://arxiv.org/abs/1606.06565) *(Paper)*: Amodei et al. (2016): five practical research problems on accidents in machine learning systems.
- [Engineering a Safer World](https://doi.org/10.7551/mitpress/8179.001.0001) *(Book)*: Leveson (2011): systems-theoretic safety engineering (STAMP and STPA) for complex software-intensive systems, open access from MIT Press.
- [ISO 26262 (road vehicles, functional safety)](https://www.iso.org/standard/68383.html) *(Standard)*: Framework for the functional safety of electrical and electronic systems in cars, a model for safety-critical software.

### Security

*Does it resist someone who deliberately tries to exploit it?* ([About this property](https://trustworthy-algorithms.com/properties/security))

- [Adversarial Robustness Toolbox](https://github.com/Trusted-AI/adversarial-robustness-toolbox) *(Tool)*: Attacks, defences and evaluation metrics against adversarial evasion, poisoning, extraction and inference threats on machine learning models.
- [MITRE ATLAS](https://atlas.mitre.org/) *(Guide)*: Knowledge base of tactics and techniques used in attacks on AI systems.
- [NIST AI 100-2: Adversarial Machine Learning](https://www.nist.gov/publications/adversarial-machine-learning-taxonomy-and-terminology-attacks-and-mitigations-0) *(Standard)*: NIST taxonomy and terminology of adversarial attacks and mitigations across predictive, generative and agentic AI.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) *(Guide)*: Community list of the most critical security risks of applications built on large language models.
- [RobustBench](https://robustbench.github.io/) *(Benchmark)*: Standardized leaderboard and benchmark evaluating model defences against adversarial attacks and corruptions.

## Socio-technical dimension

### Communication

*Do users know what the system does, what it cannot do, and when they are interacting with it?* ([About this property](https://trustworthy-algorithms.com/properties/communication))

- [Model Card Toolkit](https://github.com/tensorflow/model-card-toolkit) *(Tool)*: Automates generation of standardized model cards documenting intended scope, validated metrics and known limitations.
- [Model Cards for Model Reporting](https://doi.org/10.1145/3287560.3287596) *(Paper)*: Mitchell et al. (2019): short documents stating what a model is for, how it was evaluated and its limits.
- [People + AI Guidebook](https://pair.withgoogle.com/guidebook/) *(Guide)*: Google PAIR's guidance on designing AI products people understand, including mental models and expectations.
- [Towards Transparency by Design for Artificial Intelligence](https://doi.org/10.1007/s11948-020-00276-4) *(Paper)*: Felzmann et al. (2020): systematic framework for proactive, audience-tailored system-level disclosures.

### Explainability

*Can it give those who need them the reasons for a specific output?* ([About this property](https://trustworthy-algorithms.com/properties/explainability))

- [Captum](https://github.com/pytorch/captum) *(Tool)*: Attribution methods for PyTorch models.
- [LIME](https://github.com/marcotcr/lime) *(Tool)*: Local surrogate models that explain individual predictions of any classifier.
- [SHAP](https://github.com/shap/shap) *(Tool)*: Explanations of individual predictions based on Shapley values.

### Interpretability

*Can an expert inspect the algorithm's logic and anticipate its behavior without approximations?* ([About this property](https://trustworthy-algorithms.com/properties/interpretability))

- [Interpretable Machine Learning](https://christophm.github.io/interpretable-ml-book/) *(Book)*: Christoph Molnar's free book on interpretable models and explanation methods.
- [InterpretML](https://github.com/interpretml/interpret) *(Tool)*: Glass-box models (such as Explainable Boosting Machines) that can be read directly.
- [Stop explaining black box machine learning models for high stakes decisions](https://doi.org/10.1038/s42256-019-0048-x) *(Paper)*: Rudin (2019): the case for interpretable models instead of explaining opaque ones.

### Reliance

*Do people depend on the system as much as it warrants, no more and no less?* ([About this property](https://trustworthy-algorithms.com/properties/reliance))

- [Appropriate Reliance on AI Advice](https://doi.org/10.1145/3581641.3584066) *(Paper)*: Schemmer et al. (2023): conceptualizes and measures Relative AI Reliance (RAIR) and how explanations affect calibrated decision-making.
- [Guidelines for Human-AI Interaction](https://doi.org/10.1145/3290605.3300233) *(Paper)*: Amershi et al. (2019): 18 validated design guidelines, several about setting expectations.
- [Trust in Automation: Designing for Appropriate Reliance](https://doi.org/10.1518/hfes.46.1.50_30392) *(Paper)*: Lee and See (2004): the classic review on why people over- or under-rely on automation.
- [Trust in Automation: Integrating Empirical Evidence](https://doi.org/10.1177/0018720814547570) *(Paper)*: Hoff and Bashir (2015): systematic synthesis of empirical factors driving automation bias and algorithm disuse.

### Supervision

*Can people intervene, override, or stop the system in time?* ([About this property](https://trustworthy-algorithms.com/properties/supervision))

- [EU AI Act, Article 14: Human oversight](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) *(Regulation)*: Requirement that high-risk AI systems can be effectively overseen, overridden and stopped by people.
- [Ironies of Automation](https://doi.org/10.1016/0005-1098(83)90046-8) *(Paper)*: Bainbridge (1983): why automating a task can make the human supervisor's job harder, not easier.
- [Telerobotics, Automation, and Human Supervisory Control](https://archive.org/details/teleroboticsauto0000sher) *(Book)*: Sheridan (1992): foundational engineering text on human supervisory control levels and timely intervention.
- [The Flaws of Policies Requiring Human Oversight of Government Algorithms](https://doi.org/10.1016/j.clsr.2022.105681) *(Paper)*: Green (2022): empirical critique of rubber-stamp human-in-the-loop oversight and institutional conditions for effective intervention.

## Social dimension

### Accessibility

*Can people with diverse abilities use it on equal terms?* ([About this property](https://trustworthy-algorithms.com/properties/accessibility))

- [axe-core](https://github.com/dequelabs/axe-core) *(Tool)*: Automated accessibility testing engine for websites.
- [Considerations for AI Fairness for People with Disabilities](https://doi.org/10.1145/3362077.3362086) *(Paper)*: Trewin et al. (2019): how algorithmic systems create accessibility and fairness barriers for people with disabilities and how to mitigate them.
- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) *(Standard)*: The W3C recommendation for accessible web content.

### Accountability

*Is someone identifiably responsible for each decision, and can a third party verify it?* ([About this property](https://trustworthy-algorithms.com/properties/accountability))

- [Accountable Algorithms](https://pennlawreview.com/2017/02/23/accountable-algorithms/) *(Paper)*: Kroll et al. (2017): legal and technical foundations for verifiable accountability in automated decision systems.
- [AI Incident Database](https://incidentdatabase.ai/) *(Dataset)*: Collection of real-world harms and near harms caused by AI systems.
- [Closing the AI Accountability Gap](https://doi.org/10.1145/3351095.3372873) *(Paper)*: Raji et al. (2020): an end-to-end framework for internal algorithmic auditing.
- [What to Account For When Accounting for Algorithms](https://doi.org/10.1145/3351095.3372833) *(Paper)*: Wieringa (2020): systematic literature review structuring algorithmic accountability around Bovens' actor–forum model.

### Autonomy

*Can affected people decide for themselves, free of manipulation by the system?* ([About this property](https://trustworthy-algorithms.com/properties/autonomy))

- [Deceptive Patterns](https://www.deceptive.design/) *(Guide)*: Catalogue of interface tricks that push people into choices they did not intend.
- [Digital Services Act, Article 25](https://eur-lex.europa.eu/eli/reg/2022/2065/oj) *(Regulation)*: Ban on online interfaces that deceive or manipulate users or impair their free and informed decisions.
- [Human Autonomy in the Age of Artificial Intelligence](https://doi.org/10.1038/s42256-022-00449-9) *(Paper)*: Prunkl (2022): conceptual framework distinguishing agency, authenticity and freedom from algorithmic manipulation.
- [Technology, Autonomy, and Manipulation](https://doi.org/10.14763/2019.2.1410) *(Paper)*: Susser, Roessler and Nissenbaum (2019): foundational analysis of hidden algorithmic manipulation and threats to self-determination.

### Beneficence

*Is its cumulative effect on society and the environment positive?* ([About this property](https://trustworthy-algorithms.com/properties/beneficence))

- [A Unified Framework of Five Principles for AI in Society](https://doi.org/10.1162/99608f92.8cd550d1) *(Paper)*: Floridi and Cowls (2019): synthesizes beneficence alongside non-maleficence, autonomy, justice and explicability.
- [AI for Good (ITU)](https://aiforgood.itu.int/) *(Initiative)*: United Nations platform that connects AI projects with the Sustainable Development Goals.
- [Aligning Artificial Intelligence with Climate Change Mitigation](https://doi.org/10.1038/s41558-022-01377-7) *(Paper)*: Kaack et al. (2022): framework for assessing direct, indirect and systemic climate impacts of AI deployments.
- [Tackling Climate Change with Machine Learning](https://doi.org/10.1145/3485128) *(Paper)*: Rolnick et al. (2022): where machine learning can help to reduce emissions and adapt to climate change.

### Contestability

*Can an affected person challenge a decision and obtain a review?* ([About this property](https://trustworthy-algorithms.com/properties/contestability))

- [Conceptualising Contestability: Perspectives on Contesting Algorithmic Decisions](https://doi.org/10.1145/3449180) *(Paper)*: Lyons, Velloso and Miller (2021): legal and HCI foundations for meaningful ex-post algorithmic appeals.
- [Contestable AI by Design: Towards a Framework](https://doi.org/10.1007/s11023-022-09611-z) *(Paper)*: Alfrink et al. (2022): system features and development practices that make AI decisions open to dispute.
- [Counterfactual Explanations Without Opening the Black Box](https://jolt.law.harvard.edu/assets/articlePDFs/v31/Counterfactual-Explanations-without-Opening-the-Black-Box-Sandra-Wachter-et-al.pdf) *(Paper)*: Wachter, Mittelstadt and Russell (2018): actionable counterfactual recourse enabling affected individuals to contest automated decisions.
- [GDPR, Article 22](https://eur-lex.europa.eu/eli/reg/2016/679/oj) *(Regulation)*: Right not to be subject to solely automated decisions, and to contest them.

### Fairness

*Does it treat people and groups without unjustified discrimination?* ([About this property](https://trustworthy-algorithms.com/properties/fairness))

- [AI Fairness 360](https://github.com/Trusted-AI/AIF360) *(Tool)*: Metrics and bias mitigation algorithms across the ML pipeline.
- [Fairlearn](https://github.com/fairlearn/fairlearn) *(Tool)*: Assessment and mitigation of unfairness in machine learning models.
- [Fairness and Machine Learning](https://fairmlbook.org/) *(Book)*: Barocas, Hardt and Narayanan: free textbook on the limitations and opportunities of fairness in ML.
- [Responsible AI Toolbox](https://github.com/microsoft/responsible-ai-toolbox) *(Tool)*: Open-source suite of libraries and interfaces for error analysis, fairness, interpretability and counterfactual assessment in ML models.

## Contributing

Suggestions are welcome through an issue or a pull request: see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Maintained by [Vicente García-Díaz](https://www.vicentegarciadiaz.com) as part of [trustworthy-algorithms.com](https://trustworthy-algorithms.com).
