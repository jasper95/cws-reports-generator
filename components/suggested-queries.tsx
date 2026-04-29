import { motion } from "framer-motion";
import { Button } from "./ui/button";

export const SuggestedQueries = ({
  handleSuggestionClick,
}: {
  handleSuggestionClick: (suggestion: string) => void;
}) => {
  const suggestionQueries = [
    {
      desktop:
        "Show total collection from payments per barangay monthly and annual",
      mobile: "Collections per barangay monthly",
    },
    {
      desktop:
        "Show total collectibles billed from invoices per barangay monthly",
      mobile: "Collectibles per barangay",
    },
    {
      desktop: "Show total expenses for the system monthly and annual",
      mobile: "Total expenses",
    },
    {
      desktop:
        "Show total consumption from meter readings per barangay monthly and annual",
      mobile: "Consumption per barangay",
    },
    {
      desktop: "Show total number of active consumers per barangay",
      mobile: "Active consumers",
    },
    {
      desktop: "Show total number of inactive consumers per barangay",
      mobile: "Inactive consumers",
    },
    {
      desktop:
        "Show total number of consumers (active and inactive) per barangay",
      mobile: "All consumers",
    },
    {
      desktop: "Compare collection vs collectibles per barangay",
      mobile: "Collection vs bills",
    },
    {
      desktop: "Which barangays have the highest collection rates",
      mobile: "Top collections",
    },
    {
      desktop: "Show consumption trends per barangay over time",
      mobile: "Consumption trends",
    },
    {
      desktop: "Compare active vs inactive consumers per barangay",
      mobile: "Active vs inactive",
    },
  ];

  return (
    <motion.div
      key="suggestions"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      layout
      exit={{ opacity: 0 }}
      className="h-full overflow-y-auto"
    >
      <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-4">
        Try these queries:
      </h2>
      <div className="flex flex-wrap gap-2">
        {suggestionQueries.map((suggestion, index) => (
          <Button
            key={index}
            className={index > 5 ? "hidden sm:inline-block" : ""}
            type="button"
            variant="outline"
            onClick={() => handleSuggestionClick(suggestion.desktop)}
          >
            <span className="sm:hidden">{suggestion.mobile}</span>
            <span className="hidden sm:inline">{suggestion.desktop}</span>
          </Button>
        ))}
      </div>
    </motion.div>
  );
};
