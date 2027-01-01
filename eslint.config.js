import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const noFcMessage =
  'Do not use React.FC / FunctionComponent. Type props with an interface from src/types and write `export const Name = (props: NameProps) => ...`.'

export default defineConfig([
  globalIgnores(['dist', 'HTML']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    rules: {
      // Components and helpers are `const` arrow functions.
      'func-style': ['error', 'expression'],
      'prefer-arrow-callback': 'error',
      // No React.FC / FC / FunctionComponent.
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              importNames: ['FC', 'FunctionComponent', 'VFC'],
              message: noFcMessage,
            },
          ],
          patterns: [
            {
              // Icons: Lucide for UI, Font Awesome 6 for brand logos only.
              group: ['react-icons/*', '!react-icons/lu', '!react-icons/fa6'],
              message: 'Use react-icons/lu for UI icons and react-icons/fa6 for brand logos only.',
            },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "TSTypeReference[typeName.type='TSQualifiedName'][typeName.left.name='React'][typeName.right.name=/^(FC|FunctionComponent|VFC)$/]",
          message: noFcMessage,
        },
        {
          selector: "TSTypeReference[typeName.name=/^(FC|FunctionComponent|VFC)$/]",
          message: noFcMessage,
        },
        // Props and other types live in src/types, not in component files.
        {
          selector: 'TSInterfaceDeclaration',
          message: 'Declare interfaces in src/types and import them.',
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      // Keep window.localStorage behind the storage wrapper.
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: 'Use `storage` from @/utils/storage.' },
        { name: 'sessionStorage', message: 'Use `storage` from @/utils/storage.' },
      ],
    },
  },
  {
    // Types folder is where interfaces belong.
    files: ['src/types/**/*.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    files: ['src/utils/storage.ts'],
    rules: { 'no-restricted-globals': 'off' },
  },
  {
    files: ['*.config.{js,ts}'],
    languageOptions: { globals: globals.node },
  },
])
