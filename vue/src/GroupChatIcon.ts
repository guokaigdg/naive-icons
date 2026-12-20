import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const GroupChatIcon = defineComponent({
  name: 'GroupChatIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 10 H26 V22 H16 L11 27 V22 H6 Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M16 20 H40 V33 H30 L24 39 V33 H16 Z', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '13', cy: '16', r: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '22', cy: '16', r: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '26', cy: '27', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '33', cy: '27', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default GroupChatIcon;
