import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ThemeToggleProps {
  variant?: 'icon' | 'switch' | 'dropdown';
  className?: string;
}

export function ThemeToggle({ variant = 'icon', className }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

  if (variant === 'switch') {
    return <ThemeSwitch className={className} />;
  }

  if (variant === 'dropdown') {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'relative h-9 w-9 rounded-full',
              'hover:bg-accent/80 focus-visible:ring-2 focus-visible:ring-ring',
              'transition-colors duration-200',
              className
            )}
          >
            <Sun
              className={cn(
                'h-[1.2rem] w-[1.2rem] transition-all duration-300',
                resolvedTheme === 'dark'
                  ? 'rotate-90 scale-0 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
              )}
            />
            <Moon
              className={cn(
                'absolute h-[1.2rem] w-[1.2rem] transition-all duration-300',
                resolvedTheme === 'dark'
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-0 opacity-0'
              )}
            />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[140px]">
          <DropdownMenuItem
            onClick={() => setTheme('light')}
            className={cn(
              'flex items-center gap-2 cursor-pointer',
              theme === 'light' && 'bg-accent'
            )}
          >
            <Sun className="h-4 w-4" />
            <span>Light</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setTheme('dark')}
            className={cn(
              'flex items-center gap-2 cursor-pointer',
              theme === 'dark' && 'bg-accent'
            )}
          >
            <Moon className="h-4 w-4" />
            <span>Dark</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setTheme('system')}
            className={cn(
              'flex items-center gap-2 cursor-pointer',
              theme === 'system' && 'bg-accent'
            )}
          >
            <Monitor className="h-4 w-4" />
            <span>System</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  // Default: icon button with animated toggle
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={cn(
        'relative h-9 w-9 rounded-full',
        'hover:bg-accent/80 focus-visible:ring-2 focus-visible:ring-ring',
        'transition-all duration-200',
        className
      )}
    >
      <Sun
        className={cn(
          'h-[1.2rem] w-[1.2rem] transition-all duration-500 ease-in-out',
          resolvedTheme === 'dark'
            ? 'rotate-90 scale-0 opacity-0'
            : 'rotate-0 scale-100 opacity-100'
        )}
      />
      <Moon
        className={cn(
          'absolute h-[1.2rem] w-[1.2rem] transition-all duration-500 ease-in-out',
          resolvedTheme === 'dark'
            ? 'rotate-0 scale-100 opacity-100'
            : '-rotate-90 scale-0 opacity-0'
        )}
      />
      <span className="sr-only">
        {resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      </span>
    </Button>
  );
}

function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
      className={cn(
        'group relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full',
        'border-2 border-transparent',
        'bg-muted transition-colors duration-300 ease-in-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'hover:bg-muted/80',
        isDark ? 'bg-primary/20' : 'bg-amber-100 dark:bg-amber-100/20',
        className
      )}
    >
      {/* Track background decoration */}
      <span
        className={cn(
          'absolute inset-0 flex items-center justify-between px-1.5',
          'pointer-events-none'
        )}
      >
        <Sun
          className={cn(
            'h-3.5 w-3.5 text-amber-500 transition-opacity duration-300',
            isDark ? 'opacity-30' : 'opacity-70'
          )}
        />
        <Moon
          className={cn(
            'h-3.5 w-3.5 text-slate-400 transition-opacity duration-300',
            isDark ? 'opacity-70' : 'opacity-30'
          )}
        />
      </span>

      {/* Thumb */}
      <span
        className={cn(
          'pointer-events-none relative z-10 flex h-6 w-6 items-center justify-center',
          'rounded-full bg-background shadow-md ring-0',
          'transition-all duration-300 ease-in-out',
          isDark ? 'translate-x-7' : 'translate-x-1'
        )}
      >
        <Sun
          className={cn(
            'h-3.5 w-3.5 text-amber-500 transition-all duration-300',
            isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
          )}
        />
        <Moon
          className={cn(
            'absolute h-3.5 w-3.5 text-slate-600 dark:text-slate-300 transition-all duration-300',
            isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
          )}
        />
      </span>
    </button>
  );
}
