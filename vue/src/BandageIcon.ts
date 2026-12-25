import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const BandageIcon = defineComponent({
  name: 'BandageIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(42 24 24)' }, [
          h('path', { d: 'M15 12C15 0 33 0 33 12V36C33 48 15 48 15 36Z', fill: '#FAEDCD' }),
          h('rect', { x: '17', y: '17', width: '14', height: '14', rx: '3', fill: '#E76F51', stroke: 'none' }),
          h('circle', { cx: '24', cy: '9', r: '1.45', fill: '#8B5E3C', stroke: 'none' }),
          h('circle', { cx: '21', cy: '13', r: '1.45', fill: '#8B5E3C', stroke: 'none' }),
          h('circle', { cx: '27', cy: '13', r: '1.45', fill: '#8B5E3C', stroke: 'none' }),
          h('circle', { cx: '21', cy: '35', r: '1.45', fill: '#8B5E3C', stroke: 'none' }),
          h('circle', { cx: '27', cy: '35', r: '1.45', fill: '#8B5E3C', stroke: 'none' }),
          h('circle', { cx: '24', cy: '39', r: '1.45', fill: '#8B5E3C', stroke: 'none' }),
        ]),
      );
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

export default BandageIcon;
