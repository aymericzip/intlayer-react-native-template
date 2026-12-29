import {
  type DatabaseLocale,
  type Id,
  isDatabaseError,
  type RecordVariantValue,
} from '@intlayer/db';
import { type FC, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { useDate } from 'react-native-intlayer/format';
import { MarkdownRenderer } from 'react-native-intlayer/markdown';
import { Button } from '../../components/ui/Button';
import { Columns } from '../../components/ui/Columns';
import { Heading } from '../../components/ui/Heading';
import { Notice } from '../../components/ui/Notice';
import { Panel } from '../../components/ui/Panel';
import { PressableBox } from '../../components/ui/PressableBox';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Text } from '../../components/ui/Text';
import { getVisibleLocales } from '../../components/ui/visibleLocales';
import { createStyles } from '../../theme/createStyles';
import {
  AB_TEST_GROUPS,
  type AbTestGroup,
  getPostDetail,
  getPostTitles,
  listLatestPosts,
  type PostSummary,
} from './reads';
import { useDatabaseRead } from './useDatabaseRead';

const useStyles = createStyles((colors) => ({
  demo: { gap: 16 },
  body: { gap: 12 },
  post: {
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  selectedPost: { backgroundColor: colors.cardHover },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: {
    paddingHorizontal: 6,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.border,
  },
}));

/** Variant of a record as `_variant` returns it, for display. */
const formatVariant = (
  variant: RecordVariantValue | null | undefined,
  baseRecordLabel: string
): string => {
  if (variant === null || variant === undefined) return baseRecordLabel;

  return typeof variant === 'string' ? variant : JSON.stringify(variant);
};

const Chip: FC<{ children: ReactNode }> = ({ children }) => (
  <View style={useStyles().chip}>
    <Text size="xs" color="neutral">
      {children}
    </Text>
  </View>
);

const SubTitle: FC<{ children: ReactNode }> = ({ children }) => (
  <Text size="xs" weight="medium" color="neutral">
    {children}
  </Text>
);

/** Shows the code of a `DatabaseError`, branching on `code`, never on `message`. */
const DatabaseErrorMessage: FC<{ error: unknown }> = ({ error }) => {
  const content = useIntlayer('database-demo');

  return (
    <Notice tone="error">
      {isDatabaseError(error) ? (
        <>
          <Text mono>{error.code}</Text> {error.message}
        </>
      ) : (
        String(error)
      )}
      {!isDatabaseError(error, 'SERVER_ONLY') && (
        <Text size="xs" color="neutral">
          {'\n'}
          {content.errorHint}
        </Text>
      )}
    </Notice>
  );
};

const PostListItem: FC<{
  post: PostSummary;
  isSelected: boolean;
  onSelect: (postId: Id<'blogPost'>) => void;
}> = ({ post, isSelected, onSelect }) => {
  const styles = useStyles();
  const content = useIntlayer('database-demo');
  const formatDate = useDate();

  return (
    <PressableBox
      onPress={() => onSelect(post._id)}
      style={[styles.post, isSelected && styles.selectedPost]}
      hoverStyle={styles.selectedPost}
    >
      <Text weight="medium">{post.title}</Text>
      <Text size="xs" color="neutral">
        {post.excerpt}
      </Text>
      <Text size="xs" color="neutral">
        {post.author && content.byAuthor({ name: post.author.name })} ·{' '}
        {formatDate(post.publishedAt, { dateStyle: 'medium', timeZone: 'UTC' })}{' '}
        · {content.commentCount(post.comments.count)}
      </Text>
      <View style={styles.chips}>
        {post.tags.map((tag) => (
          <Chip key={tag._id}>{tag.label}</Chip>
        ))}
      </View>
    </PressableBox>
  );
};

const LatestPosts: FC<{
  locale: DatabaseLocale;
  group: AbTestGroup;
  selectedPostId: Id<'blogPost'> | null;
  onSelect: (postId: Id<'blogPost'>) => void;
}> = ({ locale, group, selectedPostId, onSelect }) => {
  const content = useIntlayer('database-demo');
  // Every input of the read is in its key: a new locale or group reads again
  const latestPosts = useDatabaseRead(`latest-posts:${locale}:${group}`, () =>
    listLatestPosts(locale, group)
  );

  return (
    <Panel title={content.latestPosts}>
      {latestPosts.status === 'loading' && (
        <Text color="neutral">{content.loading}</Text>
      )}
      {latestPosts.status === 'error' && (
        <DatabaseErrorMessage error={latestPosts.error} />
      )}
      {latestPosts.status === 'success' &&
        latestPosts.data.items.length === 0 && (
          <Text color="neutral">{content.noPosts}</Text>
        )}
      {latestPosts.status === 'success' &&
        latestPosts.data.items.map((post) => (
          <PostListItem
            key={post._id}
            post={post}
            isSelected={post._id === selectedPostId}
            onSelect={onSelect}
          />
        ))}
    </Panel>
  );
};

const PostTitles: FC<{ postId: Id<'blogPost'> }> = ({ postId }) => {
  const { post: postContent } = useIntlayer('database-demo');
  const { locale } = useLocale();
  const postTitles = useDatabaseRead(`post-titles:${postId}`, () =>
    getPostTitles(postId)
  );

  if (postTitles.status !== 'success' || !postTitles.data) return null;

  const titles = postTitles.data.title;
  const { visibleLocales, hiddenCount } = getVisibleLocales(
    Object.keys(titles),
    locale
  );

  return (
    <View>
      <SubTitle>{postContent.titleInEveryLocale}</SubTitle>
      {visibleLocales.map((titleLocale) => (
        <Text key={titleLocale}>
          <Text size="xs" mono color="neutral">
            {titleLocale}
          </Text>{' '}
          {titles[titleLocale as keyof typeof titles]}
        </Text>
      ))}
      {hiddenCount > 0 && (
        <Text size="xs" mono color="neutral">
          + {hiddenCount}
        </Text>
      )}
    </View>
  );
};

const PostDetailView: FC<{
  postId: Id<'blogPost'>;
  locale: DatabaseLocale;
  group: AbTestGroup;
  onClose: () => void;
}> = ({ postId, locale, group, onClose }) => {
  const styles = useStyles();
  const { abTest, post: postContent, loading } = useIntlayer('database-demo');
  const postDetail = useDatabaseRead(`post:${postId}:${locale}:${group}`, () =>
    getPostDetail(postId, locale, group)
  );

  return (
    <Panel
      title={postContent.title}
      aside={<Button onPress={onClose}>{postContent.close}</Button>}
    >
      {postDetail.status === 'loading' && (
        <Text color="neutral">{loading}</Text>
      )}
      {postDetail.status === 'error' && (
        <DatabaseErrorMessage error={postDetail.error} />
      )}
      {postDetail.status === 'success' && !postDetail.data && (
        <Text color="neutral">{postContent.notFound}</Text>
      )}
      {postDetail.status === 'success' && postDetail.data && (
        <View style={styles.body}>
          <Heading level={3} size="lg">
            {postDetail.data.title}
          </Heading>
          <Text size="xs" color="neutral">
            {abTest.servedVariant}:{' '}
            <Text mono>
              {formatVariant(postDetail.data._variant, abTest.baseRecord.value)}
            </Text>
          </Text>

          <MarkdownRenderer>{postDetail.data.content}</MarkdownRenderer>

          {postDetail.data.author && (
            <Text color="neutral">
              <Text weight="medium" color="foreground">
                {postDetail.data.author.name}
              </Text>{' '}
              {postDetail.data.author.bio}
            </Text>
          )}

          <SubTitle>{postContent.latestComments}</SubTitle>
          {postDetail.data.comments.items.map((comment) => (
            <Text key={comment._id}>
              <Text weight="medium">{comment.authorName}</Text>: {comment.body}
            </Text>
          ))}

          <SubTitle>{postContent.translationStatus}</SubTitle>
          <View style={styles.chips}>
            {Object.entries(postDetail.data._translation).map(
              ([field, status]) => (
                <Chip key={field}>
                  {field}: {status}
                </Chip>
              )
            )}
          </View>

          <PostTitles postId={postId} />
        </View>
      )}
    </Panel>
  );
};

/**
 * Intlayer Database from the app: reads of `publicRead` tables in the current
 * locale, `include` of related tables, an A/B test on record variants and
 * translation statuses.
 *
 * Writes and functions run on the server: see `db/seed.ts` and the `*.db.ts`
 * files next to this one.
 */
export const DatabaseDemo: FC = () => {
  const styles = useStyles();
  const { abTest, selectPost } = useIntlayer('database-demo');
  const { locale } = useLocale();
  // In production, take the group from an experiment, so it stays the same
  const [group, setGroup] = useState<AbTestGroup>('default');
  const [selectedPostId, setSelectedPostId] = useState<Id<'blogPost'> | null>(
    null
  );
  const groupLabels: Record<AbTestGroup, ReactNode> = {
    default: abTest.groupA,
    short_title: abTest.groupB,
  };

  return (
    <View style={styles.demo}>
      <Panel title={abTest.title}>
        <View style={styles.body}>
          <Text color="neutral">{abTest.description}</Text>
          <SegmentedControl
            label={abTest.title.value}
            value={group}
            onChange={setGroup}
            options={AB_TEST_GROUPS.map((abTestGroup) => ({
              value: abTestGroup,
              label: groupLabels[abTestGroup],
            }))}
          />
        </View>
      </Panel>

      <Columns>
        <LatestPosts
          locale={locale}
          group={group}
          selectedPostId={selectedPostId}
          onSelect={setSelectedPostId}
        />
        {selectedPostId ? (
          <PostDetailView
            postId={selectedPostId}
            locale={locale}
            group={group}
            onClose={() => setSelectedPostId(null)}
          />
        ) : (
          <Panel>
            <Text color="neutral">{selectPost}</Text>
          </Panel>
        )}
      </Columns>
    </View>
  );
};
