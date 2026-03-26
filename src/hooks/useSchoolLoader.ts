import { useEffect } from 'react';
import { useSchoolStore } from '../store/schoolStore';
import { schoolService } from '../services/schoolService';
import { getCurrentDomain } from '../utils/domainDetector';

export function useSchoolLoader() {
  const { setSchool, setLoading, setError } = useSchoolStore();

  useEffect(() => {
    async function loadSchool() {
      try {
        setLoading(true);
        const domain = getCurrentDomain();
        const school = await schoolService.getSchoolByDomain(domain);
        
        if (school) {
          setSchool(school);
          document.documentElement.style.setProperty('--theme-color', school.theme_color);
        } else {
          setError('School not found for this domain.');
        }
      } catch (err) {
        setError('Failed to load school data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadSchool();
  }, [setSchool, setLoading, setError]);
}
