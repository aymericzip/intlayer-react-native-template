import { type FC, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { Stepper } from '../../components/ui/Stepper';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';
import { webProps } from '../../utils/webProps';

const MAX_MESSAGE_COUNT = 3;

const useStyles = createStyles(() => ({
  body: { gap: 8 },
  messages: { flexDirection: 'row', alignItems: 'center', gap: 12 },
}));

/** Path of a source, relative to the project. */
const FilePath: FC<{ children: string }> = ({ children }) => (
  <Text
    size="xs"
    mono
    color="neutral"
    style={{ writingDirection: 'ltr' }}
    {...webProps({ dir: 'ltr' })}
  >
    {children}
  </Text>
);

/** The same `useIntlayer` reads content from every kind of file. */
export const ContentFilesDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('content-files-card');
  const perLocale = useIntlayer('per-locale-demo');
  const markdownFile = useIntlayer('markdown-file-demo');
  const embeddedFile = useIntlayer('embedded-file-demo');
  const profile = useIntlayer('schema-profile');
  const icuMessages = useIntlayer('icu-messages');
  const poMessages = useIntlayer('po-messages');
  const [messageCount, setMessageCount] = useState(1);

  return (
    <Columns>
      <Panel
        title={content.perLocale}
        aside={<FilePath>{'perLocale.{en,fr,es}.content.ts'}</FilePath>}
      >
        <Text weight="medium">{perLocale.title}</Text>
        <Text color="neutral">{perLocale.description}</Text>
      </Panel>

      <Panel
        title={content.markdownFile}
        aside={<FilePath>{'guide.{en,fr,es}.content.md'}</FilePath>}
      >
        <View style={styles.body}>
          <Text size="xs" color="neutral">
            {markdownFile.metadata.title} ·{' '}
            {content.readingTime({
              minutes: markdownFile.metadata.readingTime.value,
            })}
          </Text>
          {markdownFile}
        </View>
      </Panel>

      <Panel
        title={content.embeddedFile}
        aside={<FilePath>{'files/terms.{en,fr,es}.md'}</FilePath>}
      >
        {embeddedFile.terms.use()}
      </Panel>

      <Panel
        title={content.schema}
        aside={<FilePath>{"schema: 'profile'"}</FilePath>}
      >
        <Text>
          <Text color="neutral">name</Text> {profile.name}
        </Text>
        <Text>
          <Text color="neutral">role</Text> {profile.role}
        </Text>
        <Text>
          <Text color="neutral">{content.yearsOfExperience}</Text>{' '}
          {profile.yearsOfExperience}
        </Text>
      </Panel>

      <Panel
        title={content.icu}
        aside={<FilePath>{'locales/icu-messages/{locale}.json'}</FilePath>}
      >
        <View style={styles.body}>
          <Text>{icuMessages.greeting({ name: 'Ada' })}</Text>
          <View style={styles.messages}>
            <Stepper
              value={messageCount}
              onChange={setMessageCount}
              max={MAX_MESSAGE_COUNT}
              decrementLabel={`${content.messages.value} −`}
              incrementLabel={`${content.messages.value} +`}
            />
            <Text>{icuMessages.inbox(messageCount)}</Text>
          </View>
        </View>
      </Panel>

      <Panel
        title={content.po}
        aside={<FilePath>{'locale-po/po-messages.{locale}.po'}</FilePath>}
      >
        <Text weight="medium">{poMessages.headline}</Text>
        <Text color="neutral">{poMessages.tooling}</Text>
      </Panel>
    </Columns>
  );
};
