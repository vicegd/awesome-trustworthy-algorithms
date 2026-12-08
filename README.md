# Awesome Trustworthy Algorithms

A curated list of tools, standards, papers and books for building algorithms that deserve the trust we place in them.

The list is organized by the 23 properties, in three dimensions, of the framework [What makes algorithms trustworthy?](https://trustworthy-algorithms.com/framework). Each property answers one question about an algorithm. The list covers algorithms in general, not only machine learning.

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
- [Incidents](#incidents)
- [Venues](#venues)

## Frameworks, standards and regulation

- [Ethics Guidelines for Trustworthy AI](https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai) *(Guideline)*: The European Commission's High-Level Expert Group on AI: seven requirements for lawful, ethical and robust AI (2019).
- [EU Artificial Intelligence Act (Regulation (EU) 2024/1689)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) *(Regulation)*: Risk-based European law on AI, with obligations on data, documentation, transparency, human oversight, accuracy, robustness and cybersecurity.
- [ISO/IEC 42001:2023](https://www.iso.org/standard/81230.html) *(Standard)*: Management system for organizations that develop or use AI.
- [ISO/IEC TR 24028:2020](https://www.iso.org/standard/77608.html) *(Standard)*: Overview of trustworthiness in AI: transparency, controllability, threats, and how to assess reliability, safety, security and privacy.
- [NIST AI Risk Management Framework (AI RMF 1.0)](https://www.nist.gov/itl/ai-risk-management-framework) *(Standard)*: Voluntary framework to govern, map, measure and manage the risks of AI systems, with characteristics of trustworthy AI.
- [OECD AI Principles](https://oecd.ai/en/ai-principles) *(Guideline)*: Intergovernmental principles for trustworthy AI adopted by OECD members and partners.

## Technical dimension

### Containment

*How far can a failure or a compromise spread?* ([About this property](https://trustworthy-algorithms.com/properties/containment))

- [gVisor](https://github.com/google/gvisor) *(Tool)*: Application kernel that isolates containers from the host.
- [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) *(Standard)*: Architecture in which no component is trusted by default, limiting how far a compromise can spread.

### Correctness

*Does it do what its specification requires under nominal conditions, reproducibly?* ([About this property](https://trustworthy-algorithms.com/properties/correctness))

- [100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill) *(Tool)*: 100x is a skill by a former Cursor engineer that turns prompts into formally verified, production-ready code.
- [Dafny](https://github.com/dafny-lang/dafny) *(Tool)*: Programming language with a built-in verifier: specifications and proofs of correctness checked as you write the code.
- [Hypothesis](https://github.com/HypothesisWorks/hypothesis) *(Tool)*: Property-based testing for Python: generates inputs that try to break the properties a function should satisfy.
- [TLA+](https://lamport.azurewebsites.net/tla/tla.html) *(Tool)*: Specification language and model checker for concurrent and distributed algorithms.

### Efficiency

*Does it achieve its function within bounds of time, memory, and energy?* ([About this property](https://trustworthy-algorithms.com/properties/efficiency))

- [awesome-trustworthy-deep-learning](https://github.com/MinghuiChen43/awesome-trustworthy-deep-learning) *(Tool)*: A curated list of trustworthy deep learning papers. Continually updating.
- [CodeCarbon](https://github.com/mlco2/codecarbon) *(Tool)*: Estimates the energy use and carbon emissions of running code.
- [Energy and Policy Considerations for Deep Learning in NLP](https://arxiv.org/abs/1906.02243) *(Paper)*: Strubell, Ganesh and McCallum (2019): the energy and carbon cost of training large models.
- [MLPerf benchmarks (MLCommons)](https://mlcommons.org/benchmarks/) *(Benchmark)*: Industry benchmarks of training and inference performance, including power.

### Integrity

*Do data and computations remain free of corruption and unauthorized change?* ([About this property](https://trustworthy-algorithms.com/properties/integrity))

- [awesome-MLSecOps](https://github.com/RiccardoBiosas/awesome-MLSecOps) *(Tool)*: A curated list of MLSecOps tools and resources for securing machine learning and AI systems - adversarial ML defense, LLM security, AI red teaming, model scanning, supply-chain protection, and MLOps pipeline security.
- [in-toto](https://in-toto.io/) *(Tool)*: Framework to verify that every step of a software supply chain was carried out as intended.
- [Sigstore](https://www.sigstore.dev/) *(Tool)*: Signing and transparency log for software artifacts, so that tampering can be detected.

### Observability

*Can its internal state be inferred from outside while it runs?* ([About this property](https://trustworthy-algorithms.com/properties/observability))

- [Evidently](https://github.com/evidentlyai/evidently) *(Tool)*: Open-source monitoring of data drift and model quality in production.
- [langfuse](https://github.com/langfuse/langfuse) *(Tool)*: 🪢 Open source AI engineering platform: AI Gateway, agent observability, evals, and prompt/skill management, built on OpenTelemetry. One open platform for every AI call and every agent. Self-host or use Langfuse Cloud.
- [OpenTelemetry](https://opentelemetry.io/) *(Tool)*: Vendor-neutral standard and tools for traces, metrics and logs.

### Privacy

*Does it limit what can be learned about a person from it?* ([About this property](https://trustworthy-algorithms.com/properties/privacy))

- [differential-privacy](https://github.com/google/differential-privacy) *(Tool)*: Google's differential privacy libraries.
- [Opacus](https://github.com/pytorch/opacus) *(Tool)*: Training PyTorch models with differential privacy.
- [OpenDP](https://opendp.org/) *(Tool)*: Community library of vetted differential privacy algorithms.
- [The Algorithmic Foundations of Differential Privacy](https://doi.org/10.1561/0400000042) *(Book)*: Dwork and Roth (2014): the reference text on differential privacy.

### Provenance

*Where does each data item or model come from, and under which conditions may it be used?* ([About this property](https://trustworthy-algorithms.com/properties/provenance))

- [C2PA](https://c2pa.org/) *(Standard)*: Open standard to attach verifiable provenance (content credentials) to images, video and documents.
- [Datasheets for Datasets](https://doi.org/10.1145/3458723) *(Paper)*: Gebru et al. (2021): a standard set of questions documenting how a dataset was created and may be used.
- [OpenMetadata](https://github.com/open-metadata/OpenMetadata) *(Tool)*: The Open Context Layer for Data and AI , OpenMetadata is the open platform for building trusted data context and business semantics for humans, AI assistants, and agents.
- [SLSA](https://slsa.dev/) *(Standard)*: Supply-chain Levels for Software Artifacts: levels of assurance about how an artifact was built.

### Resilience

*Does it keep its essential function and recover when components fail?* ([About this property](https://trustworthy-algorithms.com/properties/resilience))

- [Chaos Monkey](https://github.com/Netflix/chaosmonkey) *(Tool)*: Randomly terminates instances in production to check that services survive failures.
- [howtheysre](https://github.com/upgundecha/howtheysre) *(Tool)*: A curated collection of publicly available resources on how technology and tech-savvy organizations around the world practice Site Reliability Engineering (SRE).
- [Site Reliability Engineering books](https://sre.google/books/) *(Book)*: Google's books on running reliable systems, free to read online.

### Reversibility

*Can the effects of an action be undone, returning to a valid state?* ([About this property](https://trustworthy-algorithms.com/properties/reversibility))

- [awesome-machine-unlearning](https://github.com/tamlhp/awesome-machine-unlearning) *(Tool)*: Awesome Machine Unlearning (A Survey of Machine Unlearning).
- [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) *(Guide)*: Storing every change as an event, so that past states can be rebuilt and changes reverted.
- [Sagas](https://doi.org/10.1145/38713.38742) *(Paper)*: Garcia-Molina and Salem (1987): long-lived transactions undone through compensating actions.

### Robustness

*Does output quality hold under noisy, unexpected, or shifted inputs?* ([About this property](https://trustworthy-algorithms.com/properties/robustness))

- [Adversarial Robustness Toolbox](https://github.com/Trusted-AI/adversarial-robustness-toolbox) *(Tool)*: Attacks, defences and robustness metrics for machine learning models.
- [RobustBench](https://robustbench.github.io/) *(Benchmark)*: Standardized leaderboard of adversarial robustness.
- [robustbench](https://github.com/RobustBench/robustbench) *(Tool)*: RobustBench: a standardized adversarial robustness benchmark [NeurIPS 2021 Benchmarks and Datasets Track].
- [WILDS](https://wilds.stanford.edu/) *(Benchmark)*: Datasets with real distribution shifts, to test models beyond their training conditions.

### Safety

*Does it avoid causing unacceptable harm to people, organizations, or the environment?* ([About this property](https://trustworthy-algorithms.com/properties/safety))

- [Concrete Problems in AI Safety](https://arxiv.org/abs/1606.06565) *(Paper)*: Amodei et al. (2016): five practical research problems on accidents in machine learning systems.
- [iFixAi](https://github.com/ifixai-ai/iFixAi) *(Tool)*: Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the agent doing what is supposed to do? With iFixAi you can have this answer in less than 120 seconds.
- [ISO 26262 (road vehicles, functional safety)](https://www.iso.org/standard/68383.html) *(Standard)*: Framework for the functional safety of electrical and electronic systems in cars, a model for safety-critical software.

### Security

*Does it resist someone who deliberately tries to exploit it?* ([About this property](https://trustworthy-algorithms.com/properties/security))

- [MITRE ATLAS](https://atlas.mitre.org/) *(Guide)*: Knowledge base of tactics and techniques used in attacks on AI systems.
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) *(Guide)*: Community list of the most critical security risks of applications built on large language models.
- [strix](https://github.com/usestrix/strix) *(Tool)*: Open-source AI penetration testing tool to find and fix your app’s vulnerabilities.

## Socio-technical dimension

### Communication

*Do users know what the system does, what it cannot do, and when they are interacting with it?* ([About this property](https://trustworthy-algorithms.com/properties/communication))

- [Model Cards for Model Reporting](https://doi.org/10.1145/3287560.3287596) *(Paper)*: Mitchell et al. (2019): short documents stating what a model is for, how it was evaluated and its limits.
- [People + AI Guidebook](https://pair.withgoogle.com/guidebook/) *(Guide)*: Google PAIR's guidance on designing AI products people understand, including mental models and expectations.

### Explainability

*Can it give those who need them the reasons for a specific output?* ([About this property](https://trustworthy-algorithms.com/properties/explainability))

- [Captum](https://github.com/pytorch/captum) *(Tool)*: Attribution methods for PyTorch models.
- [LIME](https://github.com/marcotcr/lime) *(Tool)*: Local surrogate models that explain individual predictions of any classifier.
- [semantica](https://github.com/semantica-agi/semantica) *(Tool)*: Graph-Native Semantic Layer for Trustworthy Enterprise AI.
- [SHAP](https://github.com/shap/shap) *(Tool)*: Explanations of individual predictions based on Shapley values.

### Interpretability

*Can an expert read the model and anticipate its behavior without approximations?* ([About this property](https://trustworthy-algorithms.com/properties/interpretability))

- [Interpretable Machine Learning](https://christophm.github.io/interpretable-ml-book/) *(Book)*: Christoph Molnar's free book on interpretable models and explanation methods.
- [InterpretML](https://github.com/interpretml/interpret) *(Tool)*: Glass-box models (such as Explainable Boosting Machines) that can be read directly.
- [neuron-explorer](https://github.com/lyramakesmusic/neuron-explorer) *(Tool)*: Steering-first neuron explorer for Qwen3.5-4B: push every MLP neuron, keep every rollout, browse the results.
- [Stop explaining black box machine learning models for high stakes decisions](https://doi.org/10.1038/s42256-019-0048-x) *(Paper)*: Rudin (2019): the case for interpretable models instead of explaining opaque ones.

### Reliance

*Do people depend on the system as much as it warrants, no more and no less?* ([About this property](https://trustworthy-algorithms.com/properties/reliance))

- [Guidelines for Human-AI Interaction](https://doi.org/10.1145/3290605.3300233) *(Paper)*: Amershi et al. (2019): 18 validated design guidelines, several about setting expectations.
- [Trust in Automation: Designing for Appropriate Reliance](https://doi.org/10.1518/hfes.46.1.50_30392) *(Paper)*: Lee and See (2004): the classic review on why people over- or under-rely on automation.

### Supervision

*Can people intervene, override, or stop the system in time?* ([About this property](https://trustworthy-algorithms.com/properties/supervision))

- [EU AI Act, Article 14: Human oversight](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) *(Regulation)*: Requirement that high-risk AI systems can be effectively overseen, overridden and stopped by people.
- [humanlayer](https://github.com/humanlayer/humanlayer) *(Tool)*: multiplayer coding agent workspace.
- [Ironies of Automation](https://doi.org/10.1016/0005-1098(83)90046-8) *(Paper)*: Bainbridge (1983): why automating a task can make the human supervisor's job harder, not easier.

## Social dimension

### Accessibility

*Can people with diverse abilities use it on equal terms?* ([About this property](https://trustworthy-algorithms.com/properties/accessibility))

- [axe-core](https://github.com/dequelabs/axe-core) *(Tool)*: Automated accessibility testing engine for websites.
- [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) *(Standard)*: The W3C recommendation for accessible web content.

### Accountability

*Is someone identifiably responsible for each decision, and can a third party verify it?* ([About this property](https://trustworthy-algorithms.com/properties/accountability))

- [AI Incident Database](https://incidentdatabase.ai/) *(Dataset)*: Collection of real-world harms and near harms caused by AI systems.
- [awesome-production-machine-learning](https://github.com/EthicalML/awesome-production-machine-learning) *(Tool)*: A curated list of awesome open source libraries to deploy, monitor, version and scale your machine learning.
- [Closing the AI Accountability Gap](https://doi.org/10.1145/3351095.3372873) *(Paper)*: Raji et al. (2020): an end-to-end framework for internal algorithmic auditing.

### Autonomy

*Can affected people decide for themselves, free of manipulation by the system?* ([About this property](https://trustworthy-algorithms.com/properties/autonomy))

- [Deceptive Patterns](https://www.deceptive.design/) *(Guide)*: Catalogue of interface tricks that push people into choices they did not intend.
- [Digital Services Act, Article 25](https://eur-lex.europa.eu/eli/reg/2022/2065/oj) *(Regulation)*: Ban on online interfaces that deceive or manipulate users or impair their free and informed decisions.

### Beneficence

*Is its cumulative effect on society and the environment positive?* ([About this property](https://trustworthy-algorithms.com/properties/beneficence))

- [AI for Good (ITU)](https://aiforgood.itu.int/) *(Initiative)*: United Nations platform that connects AI projects with the Sustainable Development Goals.
- [Tackling Climate Change with Machine Learning](https://doi.org/10.1145/3485128) *(Paper)*: Rolnick et al. (2022): where machine learning can help to reduce emissions and adapt to climate change.

### Contestability

*Can an affected person challenge a decision and obtain a review?* ([About this property](https://trustworthy-algorithms.com/properties/contestability))

- [Contestable AI by Design: Towards a Framework](https://doi.org/10.1007/s11023-022-09611-z) *(Paper)*: Alfrink et al. (2022): system features and development practices that make AI decisions open to dispute.
- [GDPR, Article 22](https://eur-lex.europa.eu/eli/reg/2016/679/oj) *(Regulation)*: Right not to be subject to solely automated decisions, and to contest them.

### Fairness

*Does it treat people and groups without unjustified discrimination?* ([About this property](https://trustworthy-algorithms.com/properties/fairness))

- [AI Fairness 360](https://github.com/Trusted-AI/AIF360) *(Tool)*: Metrics and bias mitigation algorithms across the ML pipeline.
- [Fairlearn](https://github.com/fairlearn/fairlearn) *(Tool)*: Assessment and mitigation of unfairness in machine learning models.
- [Fairness and Machine Learning](https://fairmlbook.org/) *(Book)*: Barocas, Hardt and Narayanan: free textbook on the limitations and opportunities of fairness in ML.
- [responsible-ai-toolbox](https://github.com/microsoft/responsible-ai-toolbox) *(Tool)*: Responsible AI Toolbox is a suite of tools providing model and data exploration and assessment user interfaces and libraries that enable a better understanding of AI systems. These interfaces and libraries empower developers and stakeholders of AI systems to develop and monitor AI more responsibly, and take better data-driven actions.

## Incidents

Real cases in which an algorithm failed people, each linked to the properties that were missing.

- [CrowdStrike outage](https://en.wikipedia.org/wiki/2024_CrowdStrike-related_IT_outages) *(Incident, 2024)*: A faulty security update crashed millions of Windows computers worldwide at once, disrupting airlines, banks and hospitals. Properties: Containment, Resilience.
- [Moffatt v. Air Canada](https://en.wikipedia.org/wiki/Moffatt_v._Air_Canada) *(Incident, 2024)*: An airline chatbot gave a passenger wrong refund information, and a tribunal held the airline responsible for it. Properties: Communication, Accountability.
- [Dutch childcare benefits scandal](https://en.wikipedia.org/wiki/Dutch_childcare_benefits_scandal) *(Incident, 2021)*: A risk system of the tax authority, which used nationality as a factor, wrongly accused thousands of families of fraud, and they had no effective way to challenge it. Properties: Fairness, Contestability, Accountability.
- [UK exam grading algorithm](https://en.wikipedia.org/wiki/2020_United_Kingdom_school_exam_grading_controversy) *(Incident, 2020)*: An algorithm that replaced cancelled exams downgraded many students, especially from disadvantaged schools, and was withdrawn after protests. Properties: Fairness, Contestability.
- [Boeing 737 MAX MCAS](https://en.wikipedia.org/wiki/Maneuvering_Characteristics_Augmentation_System) *(Incident, 2018)*: Flight control software that relied on a single sensor repeatedly pushed the nose down, and pilots had not been told it existed. Properties: Safety, Supervision, Communication.
- [Death of Elaine Herzberg](https://en.wikipedia.org/wiki/Death_of_Elaine_Herzberg) *(Incident, 2018)*: A self-driving test vehicle failed to classify a pedestrian in time while its safety driver was not watching the road. Properties: Safety, Supervision, Reliance.
- [COMPAS recidivism scores](https://en.wikipedia.org/wiki/COMPAS_(software)) *(Incident, 2016)*: Risk scores used by US courts wrongly labelled Black defendants who did not reoffend as high risk almost twice as often as white defendants. Properties: Fairness, Accountability.
- [Robodebt](https://en.wikipedia.org/wiki/Robodebt_scheme) *(Incident, 2016)*: An automated Australian scheme estimated welfare debts by averaging annual income and sent hundreds of thousands of incorrect debt notices, shifting the burden of proof to citizens. Properties: Correctness, Contestability, Accountability.
- [Tay chatbot](https://en.wikipedia.org/wiki/Tay_(chatbot)) *(Incident, 2016)*: Users manipulated a learning chatbot into posting offensive messages within a day of its launch. Properties: Robustness, Security.
- [Knight Capital](https://en.wikipedia.org/wiki/Knight_Capital_Group) *(Incident, 2012)*: A faulty deployment reactivated obsolete trading code that sent erroneous orders for 45 minutes and cost the firm about 440 million dollars. Properties: Reversibility, Containment, Supervision.
- [British Post Office scandal](https://en.wikipedia.org/wiki/British_Post_Office_scandal) *(Incident, 1999)*: Errors in the Horizon accounting software were treated as proof of theft, and hundreds of subpostmasters were prosecuted. Properties: Correctness, Accountability, Contestability.

## Venues

Conferences and journals where research on trustworthy algorithms is published.

- [AAAI/ACM AIES](https://www.aies-conference.com/) *(Conference)*: AAAI/ACM Conference on AI, Ethics, and Society.
- [ACM FAccT](https://facctconference.org/) *(Conference)*: ACM Conference on Fairness, Accountability, and Transparency, cross-disciplinary.
- [AI and Ethics](https://link.springer.com/journal/43681) *(Journal)*: Springer journal on the ethical, regulatory and policy implications of AI.
- [IEEE SaTML](https://satml.org/) *(Conference)*: IEEE Conference on Secure and Trustworthy Machine Learning.
- [IEEE/IFIP DSN](https://dblp.org/streams/conf/dsn) *(Conference)*: International Conference on Dependable Systems and Networks.
- [SAFECOMP](https://dblp.org/streams/conf/safecomp) *(Conference)*: International Conference on Computer Safety, Reliability and Security, held every year since 1979.

## Contributing

Suggestions are welcome through an issue or a pull request: see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Maintained by [Vicente García Díaz](https://www.vicentegarciadiaz.com) as part of [trustworthy-algorithms.com](https://trustworthy-algorithms.com).
