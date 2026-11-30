import { InPortTab } from "./tabs/InPortTab";
import ExpectedArrivalsTab from "./tabs/ExpectedArrivalsTab";
import { ArrivalsDeparturesTab } from "./tabs/ArrivalsDeparturesTab";
import StatisticsTab from "./tabs/StatisticsTab";
import StopTime from "./tabs/StopTime";

export const tabPages = {
  "In port": InPortTab,
  "Expected arrivals": ExpectedArrivalsTab,
  "Arrivals and departures": ArrivalsDeparturesTab,
  Statistics: StatisticsTab,
  StopTime: StopTime,
};

export const tabs = ["Overview", ...Object.keys(tabPages)];
