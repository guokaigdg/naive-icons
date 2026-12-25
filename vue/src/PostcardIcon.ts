import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const PostcardIcon = defineComponent({
  name: 'PostcardIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 10L42 12V38L6 36Z', fill: '#FAEDCD' }));
      children.push(h('rect', { x: '29', y: '15', width: '8', height: '8', rx: '1', fill: '#E76F51', 'stroke-width': sw(2.5) }));
      children.push(h('path', { d: 'M28 28H37M28 32H34', fill: 'none', 'stroke-width': sw(2.4) }));
      children.push(h('path', { d: 'M8 30L14 21L19 26L24 20V35L8 34Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '17', r: '3.6', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M24 11V36', fill: 'none', 'stroke-width': sw(2.5) }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default PostcardIcon;
