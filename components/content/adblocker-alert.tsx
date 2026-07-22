"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdblockerIcons from "@/components/content/adblocker-icons";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export type AdblockerAlertProps = {
  openSignal: boolean;
  "data-testid"?: string;
  onProceed?: () => void;
};

export const AdblockerAlert = ({
  openSignal,
  "data-testid": testId,
  onProceed,
}: AdblockerAlertProps) => {
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const router = useRouter();

  const handleProceed = () => {
    setOpen(false);
    if (onProceed) {
      onProceed();
    } else {
      router.push("/");
    }
  };

  useEffect(() => {
    if (openSignal) {
      setShowOptions(false);
      setOpen(true);
    }
  }, [openSignal, setOpen, setShowOptions]);

  const handleShowOptions = () => {
    setShowOptions(true);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent
        role="dialog"
        aria-label="adblock recommendation dialog"
        data-testid={testId || "adblocker-alert-dialog"}
        className="max-w-md p-5 sm:p-6"
      >
        <AlertDialogHeader>
          <AlertDialogTitle>
            هل أنت متأكد أنك لا تريد مانع إعلانات؟
          </AlertDialogTitle>
          <AlertDialogDescription asChild>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>
                  <a
                    href="https://github.com/MMUU6699"
                    className="font-bold text-primary hover:underline"
                  >
                    Index
                  </a>{" "}
                  نفسه خالٍ من الإعلانات. لكن مزودي التضمين الذين نجمّع منهم
                  غالباً ما يحقنون نصوصاً برمجية داخل iframes لعرض نوافذ منبثقة
                  و/أو إعلانات.
              </p>
              <p>
                إذا كنت تريد عدم وجود إعلانات <em className="italic">ولا</em>
                تريد تثبيت مانع إعلانات، استخدم طريقة{" "}
                <span className="font-semibold text-primary">Scrape</span>{" "}
                في منتقي الخادم.
              </p>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="mt-2">
          <AnimatePresence mode="wait" initial={false}>
            {!showOptions ? (
              <motion.div
                key="cta"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="flex w-full flex-col items-stretch gap-2.5"
              >
                <Button
                  variant="default"
                  className="h-auto min-h-10 w-full py-2.5 text-center text-sm leading-snug whitespace-normal"
                  onClick={handleShowOptions}
                  aria-label="Show ad blocker options"
                >
                  أظهر لي مانعات الإعلانات
                </Button>
                <Button
                  variant="outline"
                  className="h-auto min-h-10 w-full py-2.5 text-center text-sm leading-snug whitespace-normal"
                  onClick={handleProceed}
                  aria-label="Proceed without ad blocker"
                >
                  لا شكراً، لا مانع لدي من النوافذ المنبثقة
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="options"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <AdblockerIcons />
                <div className="mt-4 flex">
                  <Button
                    variant="outline"
                    className="h-auto min-h-10 w-full py-2.5 text-center text-sm leading-snug whitespace-normal"
                    onClick={handleProceed}
                    aria-label="Continue to home"
                  >
                    لا شكراً، لا مانع لدي من النوافذ المنبثقة
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AdblockerAlert;
