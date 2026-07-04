import type { IconType } from 'react-icons'
import {
  SiPython,
  SiJavascript,
  SiRuby,
  SiOpenjdk,
  SiCplusplus,
  SiC,
  SiRust,
  SiGo,
} from 'react-icons/si'

export interface LanguageConfig {
  id: string
  label: string
  fileName: string
  monacoLang: string
  icon: IconType
  color: string
  defaultCode: string
}

export const languages: LanguageConfig[] = [
  {
    id: 'python',
    label: 'Python',
    fileName: 'main.py',
    monacoLang: 'python',
    icon: SiPython,
    color: '#3572A5',
    defaultCode: `# Online Python compiler to run Python program online
print("Start small. Ship something.")
`,
  },
  {
    id: 'node',
    label: 'JavaScript',
    fileName: 'main.js',
    monacoLang: 'javascript',
    icon: SiJavascript,
    color: '#f0db4f',
    defaultCode: `// Online JavaScript compiler to run JS program online
console.log("Start small. Ship something.");
`,
  },
  {
    id: 'ruby',
    label: 'Ruby',
    fileName: 'main.rb',
    monacoLang: 'ruby',
    icon: SiRuby,
    color: '#CC342D',
    defaultCode: `# Online Ruby compiler to run Ruby program online
puts "Start small. Ship something."
`,
  },
  {
    id: 'java',
    label: 'Java',
    fileName: 'Main.java',
    monacoLang: 'java',
    icon: SiOpenjdk,
    color: '#f89820',
    defaultCode: `// Online Java compiler to run Java program online
public class Main {
    public static void main(String[] args) {
        System.out.println("Start small. Ship something.");
    }
}
`,
  },
  {
    id: 'cpp',
    label: 'C++',
    fileName: 'main.cpp',
    monacoLang: 'cpp',
    icon: SiCplusplus,
    color: '#00599C',
    defaultCode: `// Online C++ compiler to run C++ program online
#include <iostream>

int main() {
    std::cout << "Start small. Ship something." << std::endl;
    return 0;
}
`,
  },
  {
    id: 'c',
    label: 'C',
    fileName: 'main.c',
    monacoLang: 'c',
    icon: SiC,
    color: '#A8B9CC',
    defaultCode: `// Online C compiler to run C program online
#include <stdio.h>

int main() {
    printf("Start small. Ship something.");
    return 0;
}
`,
  },
  {
    id: 'rust',
    label: 'Rust',
    fileName: 'main.rs',
    monacoLang: 'rust',
    icon: SiRust,
    color: '#DEA584',
    defaultCode: `// Online Rust compiler to run Rust program online
fn main() {
    println!("Start small. Ship something.");
}
`,
  },
  {
    id: 'go',
    label: 'Go',
    fileName: 'main.go',
    monacoLang: 'go',
    icon: SiGo,
    color: '#00ADD8',
    defaultCode: `// Online Go compiler to run Go program online
package main

import "fmt"

func main() {
    fmt.Println("Start small. Ship something.")
}
`,
  },
]

export const getLanguage = (id: string): LanguageConfig =>
  languages.find((lang) => lang.id === id) ?? languages[0]
