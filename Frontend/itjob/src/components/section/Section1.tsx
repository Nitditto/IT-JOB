import { Link } from "react-router";
import { IoMdSearch } from "react-icons/io";
import SearchBar from "./SearchBar";
import api from "../../utils/api";
import { useEffect, useState } from "react";
import type { Location, Tag } from "../../types";
import { motion, type Variants } from "framer-motion";

export const Section1 = () => {
    const [jobCount, setJobCount] = useState(0);
    const [location, setLocation] = useState<Location[]>([]);
    const [tags, setTags] = useState([]);
    const [companyList, setCompanyList] = useState([]);

    useEffect(() => {
      const init = async () => {
        try {
          const jobCountRes = await api.get(`/jobs/count`);
          const locationRes = await api.get(`/locations`);
          const tagRes = await api.get(`/jobs/tags`);
          const companyRes = await api.get(`/companies`);
          setJobCount(jobCountRes.data);
          setLocation(locationRes.data);
          setTags(tagRes.data);
          setCompanyList(companyRes.data);
        } catch (error) {
          console.error("An error occured:\n", error);
        }
      }
      init();
    }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", stiffness: 70, damping: 15 
      }
    }
  };

  return (
    <>
      <div className="relative overflow-hidden border-b border-slate-200 bg-white py-[64px] lg:py-[96px] dark:border-slate-800 dark:bg-slate-950">
        
        {/* Abstract background blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-48 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-100/70 blur-[110px] dark:bg-indigo-900/20" />
          <div className="absolute -bottom-40 -right-20 h-[300px] w-[460px] rounded-full bg-sky-100/70 blur-[110px] dark:bg-sky-900/10" />
        </div>

        <motion.div 
          className="container relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-extrabold text-[32px] md:text-[44px] lg:text-[54px] text-slate-900 dark:text-white mb-[40px] text-center max-w-4xl mx-auto leading-tight md:tracking-tight"
          >
            Tìm kiếm công việc IT <span className="text-indigo-600 dark:text-indigo-400">mơ ước</span> của bạn.
            <span className="block text-[18px] md:text-[22px] font-medium text-slate-600 dark:text-slate-300 mt-4 max-w-2xl mx-auto">
              Hơn <span className="text-slate-900 dark:text-white font-bold">{jobCount.toLocaleString()}</span> cơ hội nghề nghiệp từ các công ty hàng đầu.
            </span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="max-w-5xl mx-auto mb-10 w-full px-4 md:px-0">
            <SearchBar 
              locations={location}
              tags={tags}
              companyList={companyList}
            />
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex items-center justify-center gap-x-4 flex-wrap gap-y-[15px] max-w-3xl mx-auto"
          >
            <div className="font-medium text-[16px] text-slate-500 dark:text-slate-400">
              Mọi người đang tìm kiếm:
            </div>
            <div className="flex gap-3 flex-wrap justify-center">
              {tags.slice(0, 3).map((value: Tag, index:number) => (
                <Link
                  key={index}
                  to={`/search?tags=${value.tag}`}
                  className="bg-white hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 border border-slate-300 transition-all duration-200 rounded-full px-[20px] py-1.5 font-medium text-[15px] text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200"
                >
                  {value.tag}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};
