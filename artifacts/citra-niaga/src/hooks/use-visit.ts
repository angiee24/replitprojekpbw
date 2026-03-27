import { useEffect } from "react";
import { useRecordVisit } from "@workspace/api-client-react";

export function useVisitTracker(pageName: string) {
  const { mutate } = useRecordVisit();

  useEffect(() => {
    mutate({ data: { page: pageName } });
    // Intentionally empty dependency array so it only fires on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageName]);
}
