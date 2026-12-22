/**
 * Lesson index: static imports so the Remotion bundle contains every lesson's definition,
 * generated maths data and language files. Adding a lesson = one entry here.
 */
import kmeansData from "../data/generated/kmeans.json";
import kmeansEn from "../i18n/en/kmeans.json";
import kmeansDe from "../i18n/de/kmeans.json";
import kmeansFr from "../i18n/fr/kmeans.json";
import kmeansRu from "../i18n/ru/kmeans.json";
import kmeansLesson from "../lessons/kmeans/kmeans.lesson.json";
import dtreeData from "../data/generated/dtree.json";
import dtreeEn from "../i18n/en/dtree.json";
import dtreeFr from "../i18n/fr/dtree.json";
import dtreeDe from "../i18n/de/dtree.json";
import dtreeRu from "../i18n/ru/dtree.json";
import dtreeLesson from "../lessons/dtree/dtree.lesson.json";
import leakData from "../data/generated/leak.json";
import leakDataRu from "../data/generated/leak.ru.json";
import leakEn from "../i18n/en/leak.json";
import leakFr from "../i18n/fr/leak.json";
import leakDe from "../i18n/de/leak.json";
import leakRu from "../i18n/ru/leak.json";
import leakLesson from "../lessons/leak/leak.lesson.json";
import pcaData from "../data/generated/pca.json";
import pcaEn from "../i18n/en/pca.json";
import pcaFr from "../i18n/fr/pca.json";
import pcaDe from "../i18n/de/pca.json";
import pcaRu from "../i18n/ru/pca.json";
import pcaLesson from "../lessons/pca/pca.lesson.json";
import logregData from "../data/generated/logreg.json";
import logregEn from "../i18n/en/logreg.json";
import logregFr from "../i18n/fr/logreg.json";
import logregDe from "../i18n/de/logreg.json";
import logregRu from "../i18n/ru/logreg.json";
import knnFr from "../i18n/fr/knn.json";
import knnDe from "../i18n/de/knn.json";
import knnRu from "../i18n/ru/knn.json";
import forestFr from "../i18n/fr/forest.json";
import forestDe from "../i18n/de/forest.json";
import forestRu from "../i18n/ru/forest.json";
import cvFr from "../i18n/fr/cv.json";
import cvDe from "../i18n/de/cv.json";
import cvRu from "../i18n/ru/cv.json";
import cmFr from "../i18n/fr/cm.json";
import cmDe from "../i18n/de/cm.json";
import cmRu from "../i18n/ru/cm.json";
import gbFr from "../i18n/fr/gb.json";
import gbDe from "../i18n/de/gb.json";
import gbRu from "../i18n/ru/gb.json";
import neuronFr from "../i18n/fr/neuron.json";
import neuronDe from "../i18n/de/neuron.json";
import neuronRu from "../i18n/ru/neuron.json";
import logregLesson from "../lessons/logreg/logreg.lesson.json";
import cmData from "../data/generated/cm.json";
import cmEn from "../i18n/en/cm.json";
import cmLesson from "../lessons/cm/cm.lesson.json";
import gbData from "../data/generated/gb.json";
import gbEn from "../i18n/en/gb.json";
import gbLesson from "../lessons/gb/gb.lesson.json";
import neuronData from "../data/generated/neuron.json";
import neuronEn from "../i18n/en/neuron.json";
import neuronLesson from "../lessons/neuron/neuron.lesson.json";
import svmData from "../data/generated/svm.json";
import svmEn from "../i18n/en/svm.json";
import svmLesson from "../lessons/svm/svm.lesson.json";
import missingData from "../data/generated/missing.json";
import missingEn from "../i18n/en/missing.json";
import missingLesson from "../lessons/missing/missing.lesson.json";
import backpropData from "../data/generated/backprop.json";
import backpropEn from "../i18n/en/backprop.json";
import backpropLesson from "../lessons/backprop/backprop.lesson.json";
import nbayesData from "../data/generated/nbayes.json";
import nbayesEn from "../i18n/en/nbayes.json";
import nbayesLesson from "../lessons/nbayes/nbayes.lesson.json";
import encodeData from "../data/generated/encode.json";
import encodeEn from "../i18n/en/encode.json";
import encodeLesson from "../lessons/encode/encode.lesson.json";
import optimData from "../data/generated/optim.json";
import optimEn from "../i18n/en/optim.json";
import optimLesson from "../lessons/optim/optim.lesson.json";
import normalData from "../data/generated/normal.json";
import normalEn from "../i18n/en/normal.json";
import normalLesson from "../lessons/normal/normal.lesson.json";
import rocData from "../data/generated/roc.json";
import rocEn from "../i18n/en/roc.json";
import rocLesson from "../lessons/roc/roc.lesson.json";
import cnnData from "../data/generated/cnn.json";
import cnnEn from "../i18n/en/cnn.json";
import cnnLesson from "../lessons/cnn/cnn.lesson.json";
import imbalanceData from "../data/generated/imbalance.json";
import imbalanceEn from "../i18n/en/imbalance.json";
import imbalanceLesson from "../lessons/imbalance/imbalance.lesson.json";
import attentionData from "../data/generated/attention.json";
import attentionEn from "../i18n/en/attention.json";
import attentionLesson from "../lessons/attention/attention.lesson.json";
import causationData from "../data/generated/causation.json";
import causationEn from "../i18n/en/causation.json";
import causationLesson from "../lessons/causation/causation.lesson.json";
import regularisationData from "../data/generated/regularisation.json";
import regularisationEn from "../i18n/en/regularisation.json";
import regularisationLesson from "../lessons/regularisation/regularisation.lesson.json";
import hypothesisData from "../data/generated/hypothesis.json";
import hypothesisEn from "../i18n/en/hypothesis.json";
import hypothesisLesson from "../lessons/hypothesis/hypothesis.lesson.json";
import tokeniseData from "../data/generated/tokenise.json";
import tokeniseEn from "../i18n/en/tokenise.json";
import tokeniseLesson from "../lessons/tokenise/tokenise.lesson.json";
import timeseriesData from "../data/generated/timeseries.json";
import timeseriesEn from "../i18n/en/timeseries.json";
import timeseriesLesson from "../lessons/timeseries/timeseries.lesson.json";
import driftData from "../data/generated/drift.json";
import driftEn from "../i18n/en/drift.json";
import driftLesson from "../lessons/drift/drift.lesson.json";
import generateData from "../data/generated/generate.json";
import generateEn from "../i18n/en/generate.json";
import generateLesson from "../lessons/generate/generate.lesson.json";
import regmetricsData from "../data/generated/regmetrics.json";
import regmetricsEn from "../i18n/en/regmetrics.json";
import regmetricsLesson from "../lessons/regmetrics/regmetrics.lesson.json";
import dbscanData from "../data/generated/dbscan.json";
import dbscanEn from "../i18n/en/dbscan.json";
import dbscanLesson from "../lessons/dbscan/dbscan.lesson.json";
import ragData from "../data/generated/rag.json";
import ragEn from "../i18n/en/rag.json";
import ragLesson from "../lessons/rag/rag.lesson.json";
import anomalyData from "../data/generated/anomaly.json";
import anomalyEn from "../i18n/en/anomaly.json";
import anomalyLesson from "../lessons/anomaly/anomaly.lesson.json";
import abtestData from "../data/generated/abtest.json";
import abtestEn from "../i18n/en/abtest.json";
import abtestLesson from "../lessons/abtest/abtest.lesson.json";
import fairnessData from "../data/generated/fairness.json";
import fairnessEn from "../i18n/en/fairness.json";
import fairnessLesson from "../lessons/fairness/fairness.lesson.json";
import outliersData from "../data/generated/outliers.json";
import outliersEn from "../i18n/en/outliers.json";
import outliersLesson from "../lessons/outliers/outliers.lesson.json";
import confintData from "../data/generated/confint.json";
import confintEn from "../i18n/en/confint.json";
import confintLesson from "../lessons/confint/confint.lesson.json";
import explainData from "../data/generated/explain.json";
import explainEn from "../i18n/en/explain.json";
import explainLesson from "../lessons/explain/explain.lesson.json";
import lossData from "../data/generated/loss.json";
import lossEn from "../i18n/en/loss.json";
import lossLesson from "../lessons/loss/loss.lesson.json";
import vectorsData from "../data/generated/vectors.json";
import vectorsEn from "../i18n/en/vectors.json";
import vectorsLesson from "../lessons/vectors/vectors.lesson.json";
import bayesData from "../data/generated/bayes.json";
import bayesEn from "../i18n/en/bayes.json";
import bayesLesson from "../lessons/bayes/bayes.lesson.json";
import meanmedianData from "../data/generated/meanmedian.json";
import meanmedianEn from "../i18n/en/meanmedian.json";
import meanmedianLesson from "../lessons/meanmedian/meanmedian.lesson.json";
import samplingData from "../data/generated/sampling.json";
import samplingEn from "../i18n/en/sampling.json";
import samplingLesson from "../lessons/sampling/sampling.lesson.json";
import featuresData from "../data/generated/features.json";
import featuresEn from "../i18n/en/features.json";
import featuresLesson from "../lessons/features/features.lesson.json";
import matricesData from "../data/generated/matrices.json";
import matricesEn from "../i18n/en/matrices.json";
import matricesLesson from "../lessons/matrices/matrices.lesson.json";
import gradientsData from "../data/generated/gradients.json";
import gradientsEn from "../i18n/en/gradients.json";
import gradientsLesson from "../lessons/gradients/gradients.lesson.json";
import hclustData from "../data/generated/hclust.json";
import finetuneData from "../data/generated/finetune.json";
import pipelinesData from "../data/generated/pipelines.json";
import deployingData from "../data/generated/deploying.json";
import gdprData from "../data/generated/gdpr.json";
import fraudData from "../data/generated/fraud.json";
import churnData from "../data/generated/churn.json";
import fashionData from "../data/generated/fashion.json";
import lendingData from "../data/generated/lending.json";
import hclustEn from "../i18n/en/hclust.json";
import finetuneEn from "../i18n/en/finetune.json";
import pipelinesEn from "../i18n/en/pipelines.json";
import deployingEn from "../i18n/en/deploying.json";
import gdprEn from "../i18n/en/gdpr.json";
import fraudEn from "../i18n/en/fraud.json";
import churnEn from "../i18n/en/churn.json";
import fashionEn from "../i18n/en/fashion.json";
import lendingEn from "../i18n/en/lending.json";
import hclustLesson from "../lessons/hclust/hclust.lesson.json";
import finetuneLesson from "../lessons/finetune/finetune.lesson.json";
import pipelinesLesson from "../lessons/pipelines/pipelines.lesson.json";
import deployingLesson from "../lessons/deploying/deploying.lesson.json";
import gdprLesson from "../lessons/gdpr/gdpr.lesson.json";
import fraudLesson from "../lessons/fraud/fraud.lesson.json";
import churnLesson from "../lessons/churn/churn.lesson.json";
import fashionLesson from "../lessons/fashion/fashion.lesson.json";
import lendingLesson from "../lessons/lending/lending.lesson.json";
import cvData from "../data/generated/cv.json";
import cvEn from "../i18n/en/cv.json";
import cvLesson from "../lessons/cv/cv.lesson.json";
import forestData from "../data/generated/forest.json";
import forestEn from "../i18n/en/forest.json";
import forestLesson from "../lessons/forest/forest.lesson.json";
import knnData from "../data/generated/knn.json";
import knnEn from "../i18n/en/knn.json";
import knnLesson from "../lessons/knn/knn.lesson.json";
import scalingData from "../data/generated/scaling.json";
import scalingDataFr from "../data/generated/scaling.fr.json";
import scalingDataDe from "../data/generated/scaling.de.json";
import scalingDataRu from "../data/generated/scaling.ru.json";
import scalingEn from "../i18n/en/scaling.json";
import scalingFr from "../i18n/fr/scaling.json";
import scalingDe from "../i18n/de/scaling.json";
import scalingRu from "../i18n/ru/scaling.json";
import scalingLesson from "../lessons/scaling/scaling.lesson.json";
import overfitData from "../data/generated/overfit.json";
import overfitEn from "../i18n/en/overfit.json";
import overfitFr from "../i18n/fr/overfit.json";
import overfitDe from "../i18n/de/overfit.json";
import overfitRu from "../i18n/ru/overfit.json";
import overfitLesson from "../lessons/overfit/overfit.lesson.json";
import gdData from "../data/generated/gd.json";
import gdEn from "../i18n/en/gd.json";
import gdFr from "../i18n/fr/gd.json";
import gdDe from "../i18n/de/gd.json";
import gdRu from "../i18n/ru/gd.json";
import gdLesson from "../lessons/gd/gd.lesson.json";
import linregData from "../data/generated/linreg.json";
import linregDataRu from "../data/generated/linreg.ru.json";
import gdDataRu from "../data/generated/gd.ru.json";
import prData from "../data/generated/pr.json";
import prEn from "../i18n/en/pr.json";
import prFr from "../i18n/fr/pr.json";
import prDe from "../i18n/de/pr.json";
import prRu from "../i18n/ru/pr.json";
import prLesson from "../lessons/pr/pr.lesson.json";
import linregEn from "../i18n/en/linreg.json";
import linregFr from "../i18n/fr/linreg.json";
import linregDe from "../i18n/de/linreg.json";
import linregRu from "../i18n/ru/linreg.json";
import linregLesson from "../lessons/linreg/linreg.lesson.json";
import { Lesson, LessonSchema, Strings } from "./engine/schema";

export type LessonBundle = {
  lesson: Lesson;
  data: Record<string, unknown>;
  // Per-language data that replaces entries of `data` (e.g. Russian amounts in roubles: <topic>.ru.json).
  dataByLang?: Record<string, Record<string, unknown>>;
  strings: Record<string, Strings>; // by language code
};

const raw: Record<string, Omit<LessonBundle, "lesson"> & { lesson: unknown }> = {
  "ml.unsupervised.kmeans": {
    lesson: kmeansLesson,
    data: { kmeans: kmeansData },
    strings: { en: kmeansEn as Strings, de: kmeansDe as Strings, fr: kmeansFr as Strings, ru: kmeansRu as Strings },
  },
  "ml.supervised.linreg": {
    lesson: linregLesson,
    data: { linreg: linregData },
    dataByLang: { ru: { linreg: linregDataRu } },
    strings: { en: linregEn as Strings, fr: linregFr as Strings, de: linregDe as Strings, ru: linregRu as Strings },
  },
  "ml.optimisation.gd": {
    lesson: gdLesson,
    data: { gd: gdData },
    dataByLang: { ru: { gd: gdDataRu } },
    strings: { en: gdEn as Strings, fr: gdFr as Strings, de: gdDe as Strings, ru: gdRu as Strings },
  },
  "ml.evaluation.pr": {
    lesson: prLesson,
    data: { pr: prData },
    strings: { en: prEn as Strings, fr: prFr as Strings, de: prDe as Strings, ru: prRu as Strings },
  },
  "ml.supervised.dtree": {
    lesson: dtreeLesson,
    data: { dtree: dtreeData },
    strings: { en: dtreeEn as Strings, fr: dtreeFr as Strings, de: dtreeDe as Strings, ru: dtreeRu as Strings },
  },
  "ml.data.leak": {
    lesson: leakLesson,
    data: { leak: leakData },
    dataByLang: { ru: { leak: leakDataRu } },
    strings: { en: leakEn as Strings, fr: leakFr as Strings, de: leakDe as Strings, ru: leakRu as Strings },
  },
  "ml.unsupervised.pca": {
    lesson: pcaLesson,
    data: { pca: pcaData },
    strings: { en: pcaEn as Strings, fr: pcaFr as Strings, de: pcaDe as Strings, ru: pcaRu as Strings },
  },
  "ml.supervised.logreg": {
    lesson: logregLesson,
    data: { logreg: logregData },
    strings: { en: logregEn as Strings, fr: logregFr as Strings, de: logregDe as Strings, ru: logregRu as Strings },
  },
  "ml.data.scaling": {
    lesson: scalingLesson,
    data: { scaling: scalingData, leak: leakData },
    // Cars in kilometres outside English; the borrowed churn table in roubles for Russian.
    dataByLang: { fr: { scaling: scalingDataFr }, de: { scaling: scalingDataDe }, ru: { scaling: scalingDataRu, leak: leakDataRu } },
    strings: { en: scalingEn as Strings, fr: scalingFr as Strings, de: scalingDe as Strings, ru: scalingRu as Strings },
  },
  "ml.evaluation.overfit": {
    lesson: overfitLesson,
    data: { overfit: overfitData },
    strings: { en: overfitEn as Strings, fr: overfitFr as Strings, de: overfitDe as Strings, ru: overfitRu as Strings },
  },
  "ml.supervised.knn": {
    lesson: knnLesson,
    data: { knn: knnData },
    strings: { en: knnEn as Strings, fr: knnFr as Strings, de: knnDe as Strings, ru: knnRu as Strings },
  },
  "ml.supervised.forest": {
    lesson: forestLesson,
    data: { forest: forestData },
    strings: { en: forestEn as Strings, fr: forestFr as Strings, de: forestDe as Strings, ru: forestRu as Strings },
  },
  "ml.evaluation.cv": {
    lesson: cvLesson,
    data: { cv: cvData },
    strings: { en: cvEn as Strings, fr: cvFr as Strings, de: cvDe as Strings, ru: cvRu as Strings },
  },
  "ml.evaluation.cm": {
    lesson: cmLesson,
    data: { cm: cmData },
    strings: { en: cmEn as Strings, fr: cmFr as Strings, de: cmDe as Strings, ru: cmRu as Strings },
  },
  "ml.supervised.gb": {
    lesson: gbLesson,
    data: { gb: gbData },
    strings: { en: gbEn as Strings, fr: gbFr as Strings, de: gbDe as Strings, ru: gbRu as Strings },
  },
  "ml.deep.neuron": {
    lesson: neuronLesson,
    data: { neuron: neuronData },
    strings: { en: neuronEn as Strings, fr: neuronFr as Strings, de: neuronDe as Strings, ru: neuronRu as Strings },
  },
  "ml.supervised.svm": {
    lesson: svmLesson,
    data: { svm: svmData },
    strings: { en: svmEn as Strings },
  },
  "ml.data.missing": {
    lesson: missingLesson,
    data: { missing: missingData },
    strings: { en: missingEn as Strings },
  },
  "ml.deep.backprop": {
    lesson: backpropLesson,
    data: { backprop: backpropData },
    strings: { en: backpropEn as Strings },
  },
  "ml.supervised.nbayes": {
    lesson: nbayesLesson,
    data: { nbayes: nbayesData },
    strings: { en: nbayesEn as Strings },
  },
  "ml.data.encode": {
    lesson: encodeLesson,
    data: { encode: encodeData },
    strings: { en: encodeEn as Strings },
  },
  "ml.deep.optim": {
    lesson: optimLesson,
    data: { optim: optimData },
    strings: { en: optimEn as Strings },
  },
  "ml.stats.normal": {
    lesson: normalLesson,
    data: { normal: normalData },
    strings: { en: normalEn as Strings },
  },
  "ml.evaluation.roc": {
    lesson: rocLesson,
    data: { roc: rocData },
    strings: { en: rocEn as Strings },
  },
  "ml.deep.cnn": {
    lesson: cnnLesson,
    data: { cnn: cnnData },
    strings: { en: cnnEn as Strings },
  },
  "ml.evaluation.imbalance": {
    lesson: imbalanceLesson,
    data: { imbalance: imbalanceData },
    strings: { en: imbalanceEn as Strings },
  },
  "ml.deep.attention": {
    lesson: attentionLesson,
    data: { attention: attentionData },
    strings: { en: attentionEn as Strings },
  },
  "ml.stats.causation": {
    lesson: causationLesson,
    data: { causation: causationData },
    strings: { en: causationEn as Strings },
  },
  "ml.supervised.regularisation": {
    lesson: regularisationLesson,
    data: { regularisation: regularisationData },
    strings: { en: regularisationEn as Strings },
  },
  "ml.stats.hypothesis": {
    lesson: hypothesisLesson,
    data: { hypothesis: hypothesisData },
    strings: { en: hypothesisEn as Strings },
  },
  "ml.deep.tokenise": {
    lesson: tokeniseLesson,
    data: { tokenise: tokeniseData },
    strings: { en: tokeniseEn as Strings },
  },
  "ml.supervised.timeseries": {
    lesson: timeseriesLesson,
    data: { timeseries: timeseriesData },
    strings: { en: timeseriesEn as Strings },
  },
  "ml.production.drift": {
    lesson: driftLesson,
    data: { drift: driftData },
    strings: { en: driftEn as Strings },
  },
  "ml.lm.generate": {
    lesson: generateLesson,
    data: { generate: generateData },
    strings: { en: generateEn as Strings },
  },
  "ml.eval.regmetrics": {
    lesson: regmetricsLesson,
    data: { regmetrics: regmetricsData },
    strings: { en: regmetricsEn as Strings },
  },
  "ml.unsupervised.dbscan": {
    lesson: dbscanLesson,
    data: { dbscan: dbscanData },
    strings: { en: dbscanEn as Strings },
  },
  "ml.lm.rag": {
    lesson: ragLesson,
    data: { rag: ragData },
    strings: { en: ragEn as Strings },
  },
  "ml.unsupervised.anomaly": {
    lesson: anomalyLesson,
    data: { anomaly: anomalyData },
    strings: { en: anomalyEn as Strings },
  },
  "ml.production.abtest": {
    lesson: abtestLesson,
    data: { abtest: abtestData },
    strings: { en: abtestEn as Strings },
  },
  "ml.responsible.fairness": {
    lesson: fairnessLesson,
    data: { fairness: fairnessData },
    strings: { en: fairnessEn as Strings },
  },
  "ml.data.outliers": {
    lesson: outliersLesson,
    data: { outliers: outliersData },
    strings: { en: outliersEn as Strings },
  },
  "ml.stats.confint": {
    lesson: confintLesson,
    data: { confint: confintData },
    strings: { en: confintEn as Strings },
  },
  "ml.responsible.explain": {
    lesson: explainLesson,
    data: { explain: explainData },
    strings: { en: explainEn as Strings },
  },
  "ml.learn.loss": {
    lesson: lossLesson,
    data: { loss: lossData },
    strings: { en: lossEn as Strings },
  },
  "ml.maths.vectors": {
    lesson: vectorsLesson,
    data: { vectors: vectorsData },
    strings: { en: vectorsEn as Strings },
  },
  "ml.maths.bayes": {
    lesson: bayesLesson,
    data: { bayes: bayesData },
    strings: { en: bayesEn as Strings },
  },
  "ml.stats.meanmedian": {
    lesson: meanmedianLesson,
    data: { meanmedian: meanmedianData },
    strings: { en: meanmedianEn as Strings },
  },
  "ml.stats.sampling": {
    lesson: samplingLesson,
    data: { sampling: samplingData },
    strings: { en: samplingEn as Strings },
  },
  "ml.data.features": {
    lesson: featuresLesson,
    data: { features: featuresData },
    strings: { en: featuresEn as Strings },
  },
  "ml.maths.matrices": {
    lesson: matricesLesson,
    data: { matrices: matricesData },
    strings: { en: matricesEn as Strings },
  },
  "ml.maths.gradients": {
    lesson: gradientsLesson,
    data: { gradients: gradientsData },
    strings: { en: gradientsEn as Strings },
  },
  "ml.unsupervised.hclust": {
    lesson: hclustLesson,
    data: { hclust: hclustData },
    strings: { en: hclustEn as Strings },
  },
  "ml.llm.finetune": {
    lesson: finetuneLesson,
    data: { finetune: finetuneData },
    strings: { en: finetuneEn as Strings },
  },
  "ml.production.pipelines": {
    lesson: pipelinesLesson,
    data: { pipelines: pipelinesData },
    strings: { en: pipelinesEn as Strings },
  },
  "ml.production.deploying": {
    lesson: deployingLesson,
    data: { deploying: deployingData },
    strings: { en: deployingEn as Strings },
  },
  "ml.responsible.gdpr": {
    lesson: gdprLesson,
    data: { gdpr: gdprData },
    strings: { en: gdprEn as Strings },
  },
  "ml.applications.fraud": {
    lesson: fraudLesson,
    data: { fraud: fraudData },
    strings: { en: fraudEn as Strings },
  },
  "ml.applications.churn": {
    lesson: churnLesson,
    data: { churn: churnData },
    strings: { en: churnEn as Strings },
  },
  "ml.applications.fashion": {
    lesson: fashionLesson,
    data: { fashion: fashionData },
    strings: { en: fashionEn as Strings },
  },
  "ml.applications.lending": {
    lesson: lendingLesson,
    data: { lending: lendingData },
    strings: { en: lendingEn as Strings },
  },
};

export const LESSONS: Record<string, LessonBundle> = Object.fromEntries(
  Object.entries(raw).map(([id, b]) => [id, { ...b, lesson: LessonSchema.parse(b.lesson) }])
);

export const LANGUAGES = ["en", "fr", "de", "ru"] as const;
export type Lang = (typeof LANGUAGES)[number];
