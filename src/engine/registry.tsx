/**
 * Visual registry: element `type` names used in lesson JSON → React components.
 * Adding a component to the library = one entry here. No topic-specific code.
 */
import React from "react";
import { BarCompare } from "../components/charts/BarCompare";
import { ContourPlot } from "../components/charts/ContourPlot";
import { DescentView } from "../components/charts/DescentView";
import { LossCurve } from "../components/charts/LossCurve";
import { PaymentGrid } from "../components/charts/PaymentGrid";
import { PRCurve } from "../components/charts/PRCurve";
import { ScoreCurves } from "../components/charts/ScoreCurves";
import { TreeDiagram } from "../components/charts/TreeDiagram";
import { TreePlot } from "../components/charts/TreePlot";
import { DataTable } from "../components/charts/DataTable";
import { DotPlot } from "../components/charts/DotPlot";
import { PCAView } from "../components/charts/PCAView";
import { PixelImage } from "../components/charts/PixelImage";
import { ScreeChart } from "../components/charts/ScreeChart";
import { LogisticPlot } from "../components/charts/LogisticPlot";
import { LogitPanels } from "../components/charts/LogitPanels";
import { ScaleView } from "../components/charts/ScaleView";
import { FitsPlot } from "../components/charts/FitsPlot";
import { KNNView } from "../components/charts/KNNView";
import { FoldsView } from "../components/charts/FoldsView";
import { ConfusionMatrix, PhotoGrid } from "../components/charts/CMParts";
import { BoostView, EnsembleDiagram } from "../components/charts/GBParts";
import { ActivationPlot, NeuronDiagram, NeuronPlot } from "../components/charts/NeuronParts";
import { SVMLift, SVMView } from "../components/charts/SVMParts";
import { AppTable, ImputeFlow, IncomeHist } from "../components/charts/MissingParts";
import { BackpropNet, BigNet } from "../components/charts/BackpropParts";
import { MessageFeed, SmoothView, WordShares, WordTug } from "../components/charts/NBParts";
import { ValleyView } from "../components/charts/OptimParts";
import { BellHist, NudgeWalks, SkewHist } from "../components/charts/NormalParts";
import { PairsView, RocPlot, ScoreHist } from "../components/charts/RocParts";
import { AttnBars, EmbedMap, LinkGrid, MessageCard, QKVTable, TransformerView } from "../components/charts/AttentionParts";
import { BranchScatter, CausalDiagram, PredictAction, TrialView } from "../components/charts/CausationParts";
import { DepositChart, PenaltyScale, PenaltyView, StrengthCurve, WeightBars } from "../components/charts/RegularisationParts";
import { CheckoutSplit, PMisreadings, ShuffleHist, TestGrid } from "../components/charts/HypothesisParts";
import { LetterTrap, MergeSteps, ReviewCard, SubwordView, TokenCost, TokenIds, TwoOptions } from "../components/charts/TokeniseParts";
import { Decompose, FanChart, FeatureTable, ForecastZoom, HireSeries, WalkForward } from "../components/charts/TimeseriesParts";
import { ConceptView, DistanceHist, ErrorTrend, MonitorBoard, PsiBars, WatchOut } from "../components/charts/DriftParts";
import { ChatView, LoopView, NextBars, TempView, TopPView, TrainView, WrongView } from "../components/charts/GenerateParts";
import { ErrorStrip, JobScatter, MapeView, R2View, ResidualView, Scoreboard, SquareView } from "../components/charts/RegMetricsParts";
import { CoreZoom, DensityView, GrowMap, KMeansMap, RadiusView, ReportMap } from "../components/charts/DbscanParts";
import { BenefitCards, ChunkMap, FailView, PromptView, RagChat, RagFlow } from "../components/charts/RagParts";
import { AnomalyWatch, AuditGrid, ClaimCloud, ClaimFeed, IsoCuts, OneColumn, ScoreSlider } from "../components/charts/AnomalyParts";
import { ABResult, AppHome, HistoryView, NoveltyView, PeekChart, PlanCard, SplitView } from "../components/charts/ABParts";
import { ApplicantForm, FairWatch, FixList, GroupRates, ProxyView, TradeOff, TwoMeasures } from "../components/charts/FairParts";
import { DecisionTable, ListingFeed, MeanMedian, OutlierRule, OutlierWatch, PriceStrip } from "../components/charts/OutlierParts";
import { BiasedInterval, CoverageStack, SampleMeans, SpreadVsInterval, StandardError, SurveyCard, WidthBySize } from "../components/charts/ConfParts";
import { CauseWatch, ImportanceBars, LocalExplain, NoShowBook, PetIdTrap, SharedCredit, ShuffleDemo } from "../components/charts/ExplainParts";
import { AsymLoss, CentreStrip, ErrorPenalty, LogLossCurve, LossVsCost, SalesHistory, SquaredError } from "../components/charts/LossParts";
import { BookShelf, BookVector, CosineView, DistanceView, DotDemo, ManyDims, ScaleTrap } from "../components/charts/VecParts";
import { BaseRate, BayesFormula, CountGrid, LineCamera, ProbShare, TwoQuestions, UpdateAgain } from "../components/charts/BayesParts";
import { BalancePoint, MedianLine, RangeIqr, RealFigures, SdView, SoldBoard, TwoTowns } from "../components/charts/MeanParts";
import { BellUses, CaseLoad, DrawSample, ManySamples, SizeCurves, SkewToBell, TailTrap } from "../components/charts/SampParts";
import { LeakTrap, MortTable, OtherMoves, QuietGap, RatioCards, RawToNew, ScoreLift } from "../components/charts/FeatParts";
import { ChainMats, GridMorph, Holdings, MatVec, MlMatrices, OrderShape, RecipeMatrix } from "../components/charts/MatParts";
import { ClimbPath, ContourMap, ErrorValley, GradArrow, GradTraps, SlopeNudge, TvDials } from "../components/charts/GradParts";
import { ClinicCards, ClinicMerges, ClinicTree, FamilyProfiles, LinkageTrees, ScaleFirst } from "../components/charts/HclustParts";
import { StyleGap, PromptCard, FewShotCard, FineTuneFlow, TradeTable, WhichPath, BadExamples } from "../components/charts/TuneParts";
import { RebuildGap, PipelineSteps, PinFour, RunTable, GateFlow, AuditTrail, SkewWatch } from "../components/charts/PipeParts";
import { TwoUses, BatchRun, LiveCall, DeployTable, LatencyHist, MixFeatures, FallbackPlan } from "../components/charts/DeployParts";
import { CouncilData, PurposeCard, MinimiseFields, DpiaChecklist, HumanInLoop, PseudoTable, SpecialCare } from "../components/charts/GdprParts";
import { PaymentStream, HabitCard, ScoreSplit, CostThreshold, ThreeBands, LateLabels, FraudDrift } from "../components/charts/FraudParts";
import { TradeCustomers, StopRule, OrderSigns, CallList, RiskValue, HoldBack, ChurnTraps } from "../components/charts/ChurnParts";
import { ChainStores, SoldOut, NewItem, ForecastError, SendRange, HoldStock, FashionTraps } from "../components/charts/FashionParts";
import { LoanQueue, ProfitCutoff, ScoreCheck, GroupSplit, FairTradeOff, OneRule, LendTraps } from "../components/charts/LendingParts";
import { MetricBars, SectionGrid, SplitCompare } from "../components/charts/ImbalanceParts";
import { CnnResults, DigitCards, FilterBank, FilterSlide, FlattenView, PoolView } from "../components/charts/CnnParts";
import { AdvertFeed, CodeBars, OneHotTable, ShrinkView, TitleCounts } from "../components/charts/EncodeParts";
import { BootstrapBags, FeaturePicks, FlightBoard, ForestVote } from "../components/charts/ForestParts";
import { CardPair } from "../components/ui/CardPair";
import { LineChart } from "../components/charts/LineChart";
import { ScatterPlot } from "../components/charts/ScatterPlot";
import { Equation, SummaryCard } from "../components/ui/Cards";
import { Badge, Metric, StepCycle } from "../components/ui/Hud";
import { colours, fonts, radius, series, type } from "../design/tokens";
import { formatNumber } from "./refs";

export type RenderCtx = { width: number; height: number; lang: string; idPrefix: string };
type Renderer = (props: Record<string, any>, ctx: RenderCtx) => React.ReactNode;

const seriesColour = (name?: string) => series.find((s) => s.name === name)?.colour ?? name;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * A Metric's value. With `parabola: {min, centre, k}` the value is min + k·(x − centre)², from the
 * Metric's own tweenable `x` (e.g. the error total of a line tilting about the mean point; see linreg).
 * Tween `x` with the same timing as the visual it describes, and the readout is exact at every frame.
 * With `table: {x: [...ascending], y: [...]}` the value is y at the first x ≥ the Metric's `x`
 * (e.g. precision at a cut-off: a cut-off flags exactly what the next score at or above it flags).
 */
export function metricValue(p: Record<string, any>): unknown {
  if (p.table && typeof p.x === "number") {
    const xs = p.table.x as number[];
    let lo = 0, hi = xs.length - 1;
    if (p.x > xs[hi]) return p.table.y[hi];
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] >= p.x - 1e-12) hi = mid;
      else lo = mid + 1;
    }
    return p.table.y[lo];
  }
  if (p.parabola && typeof p.x === "number") {
    const { min, centre, k } = p.parabola as { min: number; centre: number; k: number };
    return min + k * (p.x - centre) ** 2;
  }
  return p.value;
}

export const REGISTRY: Record<string, Renderer> = {
  ScatterPlot: (p, c) => <ScatterPlot {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} lang={c.lang} />,
  BarCompare: (p, c) => <BarCompare {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LossCurve: (p, c) => <LossCurve {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} />,
  DescentView: (p, c) => <DescentView {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} lang={c.lang} />,
  ContourPlot: (p, c) => <ContourPlot {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} />,
  PaymentGrid: (p, c) => <PaymentGrid {...(p as any)} width={c.width} height={c.height} />,
  ScoreCurves: (p, c) => <ScoreCurves {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PRCurve: (p, c) => <PRCurve {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DataTable: (p, c) => <DataTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DotPlot: (p, c) => <DotPlot {...(p as any)} width={c.width} height={c.height} />,
  PCAView: (p, c) => <PCAView {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} />,
  PixelImage: (p, c) => <PixelImage {...(p as any)} width={c.width} height={c.height} />,
  ScreeChart: (p, c) => <ScreeChart {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LogisticPlot: (p, c) => <LogisticPlot {...(p as any)} width={c.width} height={c.height} lang={c.lang} idPrefix={c.idPrefix} />,
  LogitPanels: (p, c) => <LogitPanels {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FlightBoard: (p, c) => <FlightBoard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BootstrapBags: (p, c) => <BootstrapBags {...(p as any)} width={c.width} height={c.height} />,
  FeaturePicks: (p, c) => <FeaturePicks {...(p as any)} width={c.width} height={c.height} />,
  ForestVote: (p, c) => <ForestVote {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ConfusionMatrix: (p, c) => <ConfusionMatrix {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PhotoGrid: (p, c) => <PhotoGrid {...(p as any)} width={c.width} height={c.height} />,
  BoostView: (p, c) => <BoostView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  EnsembleDiagram: (p, c) => <EnsembleDiagram {...(p as any)} width={c.width} height={c.height} />,
  NeuronPlot: (p, c) => <NeuronPlot {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  NeuronDiagram: (p, c) => <NeuronDiagram {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ActivationPlot: (p, c) => <ActivationPlot {...(p as any)} width={c.width} height={c.height} />,
  SVMView: (p, c) => <SVMView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SVMLift: (p, c) => <SVMLift {...(p as any)} width={c.width} height={c.height} />,
  AppTable: (p, c) => <AppTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  IncomeHist: (p, c) => <IncomeHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ImputeFlow: (p, c) => <ImputeFlow {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BackpropNet: (p, c) => <BackpropNet {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BigNet: (p, c) => <BigNet {...(p as any)} width={c.width} height={c.height} />,
  MessageFeed: (p, c) => <MessageFeed {...(p as any)} width={c.width} height={c.height} />,
  WordShares: (p, c) => <WordShares {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WordTug: (p, c) => <WordTug {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SmoothView: (p, c) => <SmoothView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AdvertFeed: (p, c) => <AdvertFeed {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CodeBars: (p, c) => <CodeBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OneHotTable: (p, c) => <OneHotTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TitleCounts: (p, c) => <TitleCounts {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ShrinkView: (p, c) => <ShrinkView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ValleyView: (p, c) => <ValleyView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BellHist: (p, c) => <BellHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScoreHist: (p, c) => <ScoreHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RocPlot: (p, c) => <RocPlot {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PairsView: (p, c) => <PairsView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DigitCards: (p, c) => <DigitCards {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FlattenView: (p, c) => <FlattenView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FilterSlide: (p, c) => <FilterSlide {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FilterBank: (p, c) => <FilterBank {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PoolView: (p, c) => <PoolView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CnnResults: (p, c) => <CnnResults {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SectionGrid: (p, c) => <SectionGrid {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MetricBars: (p, c) => <MetricBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SplitCompare: (p, c) => <SplitCompare {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MessageCard: (p, c) => <MessageCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  EmbedMap: (p, c) => <EmbedMap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AttnBars: (p, c) => <AttnBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  QKVTable: (p, c) => <QKVTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TransformerView: (p, c) => <TransformerView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LinkGrid: (p, c) => <LinkGrid {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BranchScatter: (p, c) => <BranchScatter {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CausalDiagram: (p, c) => <CausalDiagram {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PredictAction: (p, c) => <PredictAction {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TrialView: (p, c) => <TrialView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DepositChart: (p, c) => <DepositChart {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WeightBars: (p, c) => <WeightBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PenaltyView: (p, c) => <PenaltyView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PenaltyScale: (p, c) => <PenaltyScale {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  StrengthCurve: (p, c) => <StrengthCurve {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CheckoutSplit: (p, c) => <CheckoutSplit {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ShuffleHist: (p, c) => <ShuffleHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PMisreadings: (p, c) => <PMisreadings {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TestGrid: (p, c) => <TestGrid {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ReviewCard: (p, c) => <ReviewCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TwoOptions: (p, c) => <TwoOptions {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SubwordView: (p, c) => <SubwordView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MergeSteps: (p, c) => <MergeSteps {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TokenIds: (p, c) => <TokenIds {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TokenCost: (p, c) => <TokenCost {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LetterTrap: (p, c) => <LetterTrap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  HireSeries: (p, c) => <HireSeries {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  Decompose: (p, c) => <Decompose {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ForecastZoom: (p, c) => <ForecastZoom {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FeatureTable: (p, c) => <FeatureTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WalkForward: (p, c) => <WalkForward {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FanChart: (p, c) => <FanChart {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ErrorTrend: (p, c) => <ErrorTrend {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DistanceHist: (p, c) => <DistanceHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PsiBars: (p, c) => <PsiBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ConceptView: (p, c) => <ConceptView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MonitorBoard: (p, c) => <MonitorBoard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WatchOut: (p, c) => <WatchOut {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ChatView: (p, c) => <ChatView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  NextBars: (p, c) => <NextBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LoopView: (p, c) => <LoopView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TempView: (p, c) => <TempView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TopPView: (p, c) => <TopPView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TrainView: (p, c) => <TrainView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WrongView: (p, c) => <WrongView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  JobScatter: (p, c) => <JobScatter {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ErrorStrip: (p, c) => <ErrorStrip {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SquareView: (p, c) => <SquareView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MapeView: (p, c) => <MapeView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  R2View: (p, c) => <R2View {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  Scoreboard: (p, c) => <Scoreboard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ResidualView: (p, c) => <ResidualView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ReportMap: (p, c) => <ReportMap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  KMeansMap: (p, c) => <KMeansMap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CoreZoom: (p, c) => <CoreZoom {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GrowMap: (p, c) => <GrowMap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RadiusView: (p, c) => <RadiusView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DensityView: (p, c) => <DensityView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RagChat: (p, c) => <RagChat {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RagFlow: (p, c) => <RagFlow {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ChunkMap: (p, c) => <ChunkMap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PromptView: (p, c) => <PromptView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BenefitCards: (p, c) => <BenefitCards {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FailView: (p, c) => <FailView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ClaimFeed: (p, c) => <ClaimFeed {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ClaimCloud: (p, c) => <ClaimCloud {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OneColumn: (p, c) => <OneColumn {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  IsoCuts: (p, c) => <IsoCuts {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScoreSlider: (p, c) => <ScoreSlider {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AuditGrid: (p, c) => <AuditGrid {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AnomalyWatch: (p, c) => <AnomalyWatch {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AppHome: (p, c) => <AppHome {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  HistoryView: (p, c) => <HistoryView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SplitView: (p, c) => <SplitView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PlanCard: (p, c) => <PlanCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PeekChart: (p, c) => <PeekChart {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ABResult: (p, c) => <ABResult {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  NoveltyView: (p, c) => <NoveltyView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ApplicantForm: (p, c) => <ApplicantForm {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GroupRates: (p, c) => <GroupRates {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ProxyView: (p, c) => <ProxyView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TwoMeasures: (p, c) => <TwoMeasures {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TradeOff: (p, c) => <TradeOff {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FixList: (p, c) => <FixList {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FairWatch: (p, c) => <FairWatch {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ListingFeed: (p, c) => <ListingFeed {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PriceStrip: (p, c) => <PriceStrip {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MeanMedian: (p, c) => <MeanMedian {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OutlierRule: (p, c) => <OutlierRule {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DecisionTable: (p, c) => <DecisionTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OutlierWatch: (p, c) => <OutlierWatch {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SurveyCard: (p, c) => <SurveyCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SampleMeans: (p, c) => <SampleMeans {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  StandardError: (p, c) => <StandardError {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CoverageStack: (p, c) => <CoverageStack {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WidthBySize: (p, c) => <WidthBySize {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SpreadVsInterval: (p, c) => <SpreadVsInterval {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BiasedInterval: (p, c) => <BiasedInterval {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  NoShowBook: (p, c) => <NoShowBook {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ImportanceBars: (p, c) => <ImportanceBars {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ShuffleDemo: (p, c) => <ShuffleDemo {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PetIdTrap: (p, c) => <PetIdTrap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SharedCredit: (p, c) => <SharedCredit {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LocalExplain: (p, c) => <LocalExplain {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CauseWatch: (p, c) => <CauseWatch {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SalesHistory: (p, c) => <SalesHistory {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ErrorPenalty: (p, c) => <ErrorPenalty {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SquaredError: (p, c) => <SquaredError {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CentreStrip: (p, c) => <CentreStrip {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AsymLoss: (p, c) => <AsymLoss {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LogLossCurve: (p, c) => <LogLossCurve {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LossVsCost: (p, c) => <LossVsCost {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BookShelf: (p, c) => <BookShelf {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BookVector: (p, c) => <BookVector {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DistanceView: (p, c) => <DistanceView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DotDemo: (p, c) => <DotDemo {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CosineView: (p, c) => <CosineView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ManyDims: (p, c) => <ManyDims {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScaleTrap: (p, c) => <ScaleTrap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LineCamera: (p, c) => <LineCamera {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ProbShare: (p, c) => <ProbShare {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TwoQuestions: (p, c) => <TwoQuestions {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CountGrid: (p, c) => <CountGrid {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BayesFormula: (p, c) => <BayesFormula {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  UpdateAgain: (p, c) => <UpdateAgain {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SoldBoard: (p, c) => <SoldBoard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BalancePoint: (p, c) => <BalancePoint {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MedianLine: (p, c) => <MedianLine {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TwoTowns: (p, c) => <TwoTowns {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RangeIqr: (p, c) => <RangeIqr {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SdView: (p, c) => <SdView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RealFigures: (p, c) => <RealFigures {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CaseLoad: (p, c) => <CaseLoad {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DrawSample: (p, c) => <DrawSample {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ManySamples: (p, c) => <ManySamples {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SkewToBell: (p, c) => <SkewToBell {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SizeCurves: (p, c) => <SizeCurves {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BellUses: (p, c) => <BellUses {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TailTrap: (p, c) => <TailTrap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MortTable: (p, c) => <MortTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RawToNew: (p, c) => <RawToNew {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RatioCards: (p, c) => <RatioCards {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  QuietGap: (p, c) => <QuietGap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScoreLift: (p, c) => <ScoreLift {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OtherMoves: (p, c) => <OtherMoves {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LeakTrap: (p, c) => <LeakTrap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  Holdings: (p, c) => <Holdings {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RecipeMatrix: (p, c) => <RecipeMatrix {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MatVec: (p, c) => <MatVec {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GridMorph: (p, c) => <GridMorph {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ChainMats: (p, c) => <ChainMats {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MlMatrices: (p, c) => <MlMatrices {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OrderShape: (p, c) => <OrderShape {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TvDials: (p, c) => <TvDials {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ContourMap: (p, c) => <ContourMap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SlopeNudge: (p, c) => <SlopeNudge {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GradArrow: (p, c) => <GradArrow {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ClimbPath: (p, c) => <ClimbPath {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ErrorValley: (p, c) => <ErrorValley {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GradTraps: (p, c) => <GradTraps {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ClinicCards: (p, c) => <ClinicCards {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ClinicMerges: (p, c) => <ClinicMerges {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ClinicTree: (p, c) => <ClinicTree {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FamilyProfiles: (p, c) => <FamilyProfiles {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LinkageTrees: (p, c) => <LinkageTrees {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScaleFirst: (p, c) => <ScaleFirst {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  StyleGap: (p, c) => <StyleGap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PromptCard: (p, c) => <PromptCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FewShotCard: (p, c) => <FewShotCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FineTuneFlow: (p, c) => <FineTuneFlow {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TradeTable: (p, c) => <TradeTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  WhichPath: (p, c) => <WhichPath {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BadExamples: (p, c) => <BadExamples {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RebuildGap: (p, c) => <RebuildGap {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PipelineSteps: (p, c) => <PipelineSteps {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PinFour: (p, c) => <PinFour {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RunTable: (p, c) => <RunTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GateFlow: (p, c) => <GateFlow {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  AuditTrail: (p, c) => <AuditTrail {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SkewWatch: (p, c) => <SkewWatch {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TwoUses: (p, c) => <TwoUses {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BatchRun: (p, c) => <BatchRun {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LiveCall: (p, c) => <LiveCall {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DeployTable: (p, c) => <DeployTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LatencyHist: (p, c) => <LatencyHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MixFeatures: (p, c) => <MixFeatures {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FallbackPlan: (p, c) => <FallbackPlan {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CouncilData: (p, c) => <CouncilData {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PurposeCard: (p, c) => <PurposeCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  MinimiseFields: (p, c) => <MinimiseFields {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  DpiaChecklist: (p, c) => <DpiaChecklist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  HumanInLoop: (p, c) => <HumanInLoop {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PseudoTable: (p, c) => <PseudoTable {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SpecialCare: (p, c) => <SpecialCare {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  PaymentStream: (p, c) => <PaymentStream {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  HabitCard: (p, c) => <HabitCard {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScoreSplit: (p, c) => <ScoreSplit {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CostThreshold: (p, c) => <CostThreshold {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ThreeBands: (p, c) => <ThreeBands {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LateLabels: (p, c) => <LateLabels {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FraudDrift: (p, c) => <FraudDrift {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  TradeCustomers: (p, c) => <TradeCustomers {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  StopRule: (p, c) => <StopRule {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OrderSigns: (p, c) => <OrderSigns {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  CallList: (p, c) => <CallList {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  RiskValue: (p, c) => <RiskValue {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  HoldBack: (p, c) => <HoldBack {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ChurnTraps: (p, c) => <ChurnTraps {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ChainStores: (p, c) => <ChainStores {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SoldOut: (p, c) => <SoldOut {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  NewItem: (p, c) => <NewItem {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ForecastError: (p, c) => <ForecastError {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SendRange: (p, c) => <SendRange {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  HoldStock: (p, c) => <HoldStock {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FashionTraps: (p, c) => <FashionTraps {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LoanQueue: (p, c) => <LoanQueue {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ProfitCutoff: (p, c) => <ProfitCutoff {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScoreCheck: (p, c) => <ScoreCheck {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  GroupSplit: (p, c) => <GroupSplit {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FairTradeOff: (p, c) => <FairTradeOff {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  OneRule: (p, c) => <OneRule {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LendTraps: (p, c) => <LendTraps {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  BaseRate: (p, c) => <BaseRate {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  ScaleView: (p, c) => <ScaleView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  NudgeWalks: (p, c) => <NudgeWalks {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  SkewHist: (p, c) => <SkewHist {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FoldsView: (p, c) => <FoldsView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  KNNView: (p, c) => <KNNView {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  FitsPlot: (p, c) => <FitsPlot {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} />,
  CardPair: (p, c) => <CardPair {...(p as any)} width={c.width} height={c.height} />,
  TreePlot: (p, c) => <TreePlot {...(p as any)} width={c.width} height={c.height} idPrefix={c.idPrefix} lang={c.lang} />,
  TreeDiagram: (p, c) => <TreeDiagram {...(p as any)} width={c.width} height={c.height} lang={c.lang} />,
  LineChart: (p, c) => <LineChart {...(p as any)} width={c.width} height={c.height} />,
  SummaryCard: (p, c) => <SummaryCard items={p.items} reveal={p.reveal} width={c.width} height={c.height} />,
  Equation: (p) => <Equation parts={p.parts} size={p.size} />,
  Badge: (p) => <Badge text={p.text} icon={p.icon} colour={seriesColour(p.colour) ?? colours.accent.success} scale={p.scale ?? 1} />,
  StepCycle: (p) => <StepCycle steps={p.steps} active={p.active === 0 || p.active === 1 ? p.active : null} />,
  Metric: (p, c) => (
    <Metric
      label={p.label}
      value={(() => {
        const v = metricValue(p);
        return typeof v === "number" ? formatNumber(v, p.formatByLang?.[c.lang] ?? p.format ?? "fixed1", c.lang) : String(v ?? "");
      })()}
      colour={seriesColour(p.colour) ?? colours.text.warm}
    />
  ),
  ComparisonGrid: (p, c) => <ComparisonGrid {...(p as any)} ctx={c} />,
};

/**
 * Grid of small multiples. Each cell holds any registered visual with a heading.
 * `reveal` 0..1 reveals cells sequentially (stagger) or all at once (stagger 0).
 */
export const ComparisonGrid: React.FC<{
  rows: number;
  cols: number;
  cells: { heading: string; type: string; props: Record<string, any>; badge?: string }[];
  /** Grid props copied into every cell's props, so one action can drive all cells (e.g. ["step"]). */
  pass?: string[];
  [k: string]: unknown;
  reveal?: number;
  stagger?: number;
  gap?: number;
  top?: number;
  ctx: RenderCtx;
}> = ({ rows, cols, cells, reveal = 1, stagger = 0.7, gap = 22, top = 92, ctx, pass = [], ...rest }) => {
  const shared = Object.fromEntries(pass.filter((k) => k in rest).map((k) => [k, rest[k]]));
  const side = 30;
  const cw = (ctx.width - side * 2 - gap * (cols - 1)) / cols;
  const ch = (ctx.height - top - side - gap * (rows - 1)) / rows;
  const headH = 48;
  const n = cells.length;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {cells.map((cell, i) => {
        const r = Math.floor(i / cols);
        const col = i % cols;
        const t = stagger <= 0 || n <= 1 ? clamp01(reveal) : clamp01((reveal - (stagger * i) / (n - 1)) / (1 - stagger));
        const render = REGISTRY[cell.type];
        return (
          <div key={i} style={{ position: "absolute", left: side + col * (cw + gap), top: top + r * (ch + gap), width: cw, height: ch, opacity: t, transform: `scale(${0.94 + 0.06 * t})` }}>
            <div style={{ height: headH, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, fontFamily: fonts.mono, fontWeight: 600, fontSize: type.hud, color: colours.text.warm, letterSpacing: "0.08em" }}>
              {cell.heading}
              {cell.badge && <span style={{ color: colours.text.muted, fontWeight: 400 }}>{cell.badge}</span>}
            </div>
            <div style={{ position: "absolute", top: headH, left: 0, width: cw, height: ch - headH, borderRadius: radius.chip, background: "rgba(230,246,245,0.03)", border: "1.5px solid rgba(127,216,214,0.14)", overflow: "hidden" }}>
              {render?.({ ...cell.props, ...shared }, { ...ctx, width: cw, height: ch - headH, idPrefix: `${ctx.idPrefix}-g${i}` })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
