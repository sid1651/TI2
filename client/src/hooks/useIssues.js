import { useEffect, useState } from "react";
import { getIssues } from "../api/issue.api";

export default function useIssues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchIssues = async () => {
    setLoading(true);
    const res = await getIssues();
    setIssues(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return {
    issues,
    loading,
    refreshIssues: fetchIssues,
  };
}
