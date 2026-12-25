import { type FC, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { DemoRow } from '../../components/ui/DemoRow';
import { Panel } from '../../components/ui/Panel';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Stepper } from '../../components/ui/Stepper';
import { Text } from '../../components/ui/Text';
import { TextField } from '../../components/ui/TextField';
import { Toggle } from '../../components/ui/Toggle';
import { createStyles } from '../../theme/createStyles';

const GENDERS = ['male', 'female', 'fallback'] as const;
const POST_STATUSES = ['draft', 'published', 'scheduled', 'archived'] as const;
const MAX_COUNT = 12;

type Gender = (typeof GENDERS)[number];
type PostStatus = (typeof POST_STATUSES)[number];

const useStyles = createStyles(() => ({
  demo: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  controls: { flexGrow: 1, flexShrink: 1, flexBasis: 280 },
  controlList: { gap: 20 },
  control: { gap: 6 },
  rows: { flexGrow: 3, flexShrink: 1, flexBasis: 340, minWidth: 0 },
}));

const Control: FC<{ label: ReactNode; children: ReactNode }> = ({
  label,
  children,
}) => (
  <View style={useStyles().control}>
    <Text size="xs" color="neutral">
      {label}
    </Text>
    {children}
  </View>
);

/**
 * Playground of the content nodes: the controls feed the values every node
 * is called with.
 */
export const ContentNodesDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('content-nodes');
  const controls = content.controls;
  const [count, setCount] = useState(1);
  const [name, setName] = useState('Alex');
  const [isOnline, setIsOnline] = useState(true);
  const [gender, setGender] = useState<Gender>('female');
  const [status, setStatus] = useState<PostStatus>('published');

  return (
    <View style={styles.demo}>
      <View style={styles.controls}>
        <Panel>
          <View style={styles.controlList}>
            <Control label={controls.count}>
              <Stepper
                value={count}
                onChange={setCount}
                max={MAX_COUNT}
                decrementLabel={controls.decrement.value}
                incrementLabel={controls.increment.value}
              />
            </Control>

            <Control label={controls.name}>
              <TextField
                aria-label={controls.name.value}
                value={name}
                onChangeText={setName}
              />
            </Control>

            <Control label={controls.online}>
              <Toggle
                label={controls.online.value}
                isOn={isOnline}
                onChange={setIsOnline}
              />
            </Control>

            <Control label={controls.gender}>
              <SegmentedControl
                label={controls.gender.value}
                value={gender}
                onChange={setGender}
                options={GENDERS.map((genderOption) => ({
                  value: genderOption,
                  label: controls.genders[genderOption],
                }))}
              />
            </Control>

            <Control label={controls.status}>
              <SegmentedControl
                label={controls.status.value}
                value={status}
                onChange={setStatus}
                options={POST_STATUSES.map((statusOption) => ({
                  value: statusOption,
                  label: statusOption,
                }))}
              />
            </Control>
          </View>
        </Panel>
      </View>

      <View style={styles.rows}>
        <DemoRow api="t()" call="content.title">
          {content.title}
        </DemoRow>
        <DemoRow api="insert()" call={`content.welcome({ name: '${name}' })`}>
          {content.welcome({ name })}
        </DemoRow>
        <DemoRow api="plural()" call={`content.inbox(${count})`}>
          {content.inbox(count)}
        </DemoRow>
        <DemoRow
          api="plural() + insert"
          call={`content.inboxSummary({ count: ${count}, name })`}
        >
          {content.inboxSummary({ count, name })}
        </DemoRow>
        <DemoRow api="enu()" call={`content.stock(${count})`}>
          {content.stock(count)}
        </DemoRow>
        <DemoRow api="cond()" call={`content.availability(${isOnline})`}>
          {content.availability(isOnline)}
        </DemoRow>
        <DemoRow
          api="gender() + insert()"
          call={`content.profileUpdate('${gender}')({ name })`}
        >
          {content.profileUpdate(gender)({ name })}
        </DemoRow>
        <DemoRow api="select()" call={`content.postStatus('${status}')`}>
          {content.postStatus(status)}
        </DemoRow>
        <DemoRow api="nest()" call="nest('showcase', 'cards.nodes.title')">
          {content.nestedTitle}
        </DemoRow>
        <DemoRow api="arrays & objects" call="content.team.map(…)">
          {content.team.map((member, memberIndex) => (
            <Text key={member.name.value}>
              {memberIndex > 0 && '\n'}
              {member.name} · <Text color="neutral">{member.role}</Text>
            </Text>
          ))}
        </DemoRow>
      </View>
    </View>
  );
};
